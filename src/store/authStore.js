import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, googleProvider, db } from '../config/firebase';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      userRole: null, // 'personal', 'empresa', 'arquitectura'
      isAuthenticated: false,
      isLoading: false,
      error: null,
      isFirstLogin: false,

      // Login con email y contraseña
      login: async (credentials) => {
        set({ isLoading: true, error: null });

        try {
          const userCredential = await signInWithEmailAndPassword(
            auth,
            credentials.email,
            credentials.password
          );

          const user = userCredential.user;

          set({
            user: {
              uid: user.uid,
              email: user.email,
              displayName: user.displayName,
              photoURL: user.photoURL,
            },
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          let errorMessage = 'Error al iniciar sesión';

          if (error.code === 'auth/user-not-found') {
            errorMessage = 'Usuario no encontrado';
          } else if (error.code === 'auth/wrong-password') {
            errorMessage = 'Contraseña incorrecta';
          } else if (error.code === 'auth/invalid-email') {
            errorMessage = 'Email inválido';
          } else if (error.code === 'auth/user-disabled') {
            errorMessage = 'Usuario deshabilitado';
          }

          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: errorMessage,
          });
          throw error;
        }
      },

      // Registro con email y contraseña
      register: async (data) => {
        set({ isLoading: true, error: null });

        try {
          // Crear usuario en Firebase
          const userCredential = await createUserWithEmailAndPassword(
            auth,
            data.email,
            data.password
          );

          const user = userCredential.user;

          // Actualizar perfil con el nombre
          await updateProfile(user, {
            displayName: data.name,
          });

          set({
            user: {
              uid: user.uid,
              email: user.email,
              displayName: data.name,
              photoURL: user.photoURL,
            },
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          let errorMessage = 'Error al registrarse';

          if (error.code === 'auth/email-already-in-use') {
            errorMessage = 'El email ya está en uso';
          } else if (error.code === 'auth/invalid-email') {
            errorMessage = 'Email inválido';
          } else if (error.code === 'auth/weak-password') {
            errorMessage = 'La contraseña debe tener al menos 6 caracteres';
          }

          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: errorMessage,
          });
          throw error;
        }
      },

      // Login con Google
      signInWithGoogle: async () => {
        set({ isLoading: true, error: null });

        try {
          const result = await signInWithPopup(auth, googleProvider);
          const user = result.user;

          set({
            user: {
              uid: user.uid,
              email: user.email,
              displayName: user.displayName,
              photoURL: user.photoURL,
            },
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });

          return user;
        } catch (error) {
          let errorMessage = 'Error con Google OAuth';

          if (error.code === 'auth/popup-closed-by-user') {
            errorMessage = 'Popup cerrado por el usuario';
          } else if (error.code === 'auth/cancelled-popup-request') {
            errorMessage = 'Popup cancelado';
          }

          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: errorMessage,
          });
          throw error;
        }
      },

      // Login con Google usando credential (para @react-oauth/google)
      loginWithGoogle: async (data) => {
        set({ isLoading: true, error: null });

        try {
          // En este caso ya tenemos los datos del usuario desde Google OAuth
          // Los guardamos directamente sin Firebase Auth
          // (O podrías crear un custom token con Firebase Admin SDK desde el backend)

          set({
            user: {
              uid: data.googleId,
              email: data.email,
              displayName: data.name,
              photoURL: data.avatarUrl,
            },
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: 'Error con Google OAuth',
          });
          throw error;
        }
      },

      // Cerrar sesión
      signOut: async () => {
        try {
          await firebaseSignOut(auth);
          set({ user: null, isAuthenticated: false, error: null });
        } catch (error) {
          set({ error: error.message });
          throw error;
        }
      },

      // Alias para compatibilidad
      logout: () => {
        return get().signOut();
      },

      // Limpiar errores
      clearError: () => set({ error: null }),

      // Inicializar autenticación
      initAuth: () => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
          if (user) {
            set({
              user: {
                uid: user.uid,
                email: user.email,
                displayName: user.displayName,
                photoURL: user.photoURL,
              },
              isAuthenticated: true,
              isLoading: false,
            });

            // Cargar rol del usuario desde Firestore
            await get().fetchUserRole(user.uid);
          } else {
            set({
              user: null,
              userRole: null,
              isAuthenticated: false,
              isLoading: false,
              isFirstLogin: false
            });
          }
        });
        return unsubscribe;
      },

      // Obtener usuario actual
      fetchCurrentUser: async () => {
        const currentUser = auth.currentUser;
        if (currentUser) {
          set({
            user: {
              uid: currentUser.uid,
              email: currentUser.email,
              displayName: currentUser.displayName,
              photoURL: currentUser.photoURL,
            },
            isAuthenticated: true,
          });
        }
      },

      // Obtener rol del usuario desde Firestore
      fetchUserRole: async (uid) => {
        try {
          const userDoc = await getDoc(doc(db, 'users', uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            set({
              userRole: userData.role,
              isFirstLogin: false
            });
            return userData.role;
          } else {
            // Usuario nuevo, no tiene rol
            set({
              userRole: null,
              isFirstLogin: true
            });
            return null;
          }
        } catch (error) {
          console.error('Error al obtener rol del usuario:', error);
          set({ error: 'Error al obtener perfil del usuario' });
          return null;
        }
      },

      // Establecer rol del usuario en Firestore
      setUserRole: async (uid, role) => {
        try {
          await setDoc(doc(db, 'users', uid), {
            role,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }, { merge: true });

          set({
            userRole: role,
            isFirstLogin: false
          });

          return true;
        } catch (error) {
          console.error('Error al guardar rol del usuario:', error);
          set({ error: 'Error al guardar perfil del usuario' });
          return false;
        }
      },
    }),
    {
      name: 'urbi-auth-storage',
      partialize: (state) => ({
        user: state.user,
        userRole: state.userRole,
        isAuthenticated: state.isAuthenticated,
        isFirstLogin: state.isFirstLogin,
      }),
    }
  )
);
