# 🔐 Sistema de Autenticación Completo - URBI.AI

## ✅ Implementado

Se ha implementado un sistema de autenticación completo basado en el código de **AWS Cloud Clubs**, con soporte para:

---

## 🎯 Características

### 1. **Login con Email y Contraseña**
- ✅ Firebase Authentication
- ✅ Registro de nuevos usuarios
- ✅ Login de usuarios existentes
- ✅ Validación de email
- ✅ Contraseña mínima de 6 caracteres
- ✅ Manejo de errores en español

### 2. **Login con Google OAuth**
- ✅ Botón de Google integrado
- ✅ @react-oauth/google
- ✅ Decode de JWT token
- ✅ Guardado de foto de perfil
- ✅ Una sola click para login

### 3. **Gestión de Estado con Zustand**
- ✅ Persistencia en localStorage
- ✅ Estado global de autenticación
- ✅ Loading states
- ✅ Error handling
- ✅ Auto-login al recargar

---

## 📂 Archivos Creados/Modificados

### **Nuevos Archivos:**

1. **`src/pages/Login.jsx`**
   - Página de login/registro
   - Formulario con validación
   - Integración con Google OAuth
   - Toggle entre login y registro
   - Mensajes de error
   - Show/hide password

2. **`src/store/authStore.js` (actualizado)**
   - `login(credentials)` - Login con email/password
   - `register(data)` - Registro con email/password
   - `signInWithGoogle()` - Login con popup de Google (Firebase)
   - `loginWithGoogle(data)` - Login con @react-oauth/google
   - `signOut()` - Cerrar sesión
   - `clearError()` - Limpiar errores
   - `initAuth()` - Listener de autenticación
   - `fetchCurrentUser()` - Obtener usuario actual

### **Archivos Modificados:**

1. **`src/App.jsx`**
   - Agregada ruta `/login`

2. **`src/components/layout/Header.jsx`**
   - Botón "Iniciar Sesión" ahora redirige a `/login`

3. **`src/pages/Home.jsx`**
   - Botón "Iniciar Sesión" redirige a `/login`

4. **`.env.example`**
   - Agregada variable `VITE_GOOGLE_CLIENT_ID`

---

## 🚀 Cómo Usar

### **Opción 1: Solo Email/Password (Firebase)**

#### Paso 1: Configurar Firebase
```bash
# Ya está configurado en src/config/firebase.js
# Solo necesitas agregar tus credenciales en .env
```

#### Paso 2: Agregar credenciales
```env
# .env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu-proyecto
VITE_FIREBASE_STORAGE_BUCKET=tu-proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

#### Paso 3: Habilitar Email/Password en Firebase
1. Ve a Firebase Console → Authentication
2. Pestaña "Sign-in method"
3. Habilita "Email/Password"

**¡Listo!** Ya puedes registrar usuarios con email y contraseña.

---

### **Opción 2: Con Google OAuth (Recomendado)**

#### Paso 1: Obtener Google Client ID

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Ve a "APIs y servicios" → "Credenciales"
4. Click en "Crear credenciales" → "ID de cliente de OAuth 2.0"
5. Tipo de aplicación: **Aplicación web**
6. Orígenes autorizados de JavaScript:
   ```
   http://localhost:5173
   http://localhost:3000
   https://tu-dominio.com
   ```
7. Copia el **Client ID**

#### Paso 2: Agregar Client ID
```env
# .env
VITE_GOOGLE_CLIENT_ID=123456789-abc123.apps.googleusercontent.com
```

#### Paso 3: Habilitar Google en Firebase
1. Firebase Console → Authentication
2. Pestaña "Sign-in method"
3. Habilita "Google"
4. Agrega tu email de soporte

**¡Listo!** Ahora aparecerá el botón de Google en la página de login.

---

## 🎨 Pantalla de Login

### Características:
- **Diseño**: Basado en AWS Cloud Clubs
- **Responsive**: Mobile-first
- **Animaciones**: Framer Motion
- **Modo dual**: Login / Registro

### Campos del Formulario:

**Modo Registro:**
- Nombre (texto)
- Email (email)
- Contraseña (password, min 6 caracteres)

**Modo Login:**
- Email (email)
- Contraseña (password)
- Link "¿Olvidaste tu contraseña?"

### Botones:
1. **Google OAuth** (si está configurado)
2. **Crear cuenta / Iniciar Sesión**
3. **Toggle**: "¿Ya tienes cuenta? / ¿No tienes cuenta?"
4. **Volver al inicio**

---

## 🔄 Flujo de Autenticación

### **Registro:**
```
1. Usuario completa formulario (nombre, email, password)
2. Click en "Crear cuenta"
3. Se crea usuario en Firebase Auth
4. Se actualiza perfil con el nombre
5. Se guarda en Zustand + localStorage
6. Redirección a /dashboard
```

### **Login:**
```
1. Usuario ingresa email y password
2. Click en "Iniciar Sesión"
3. Se valida con Firebase Auth
4. Se guarda en Zustand + localStorage
5. Redirección a /dashboard
```

### **Login con Google:**
```
1. Click en botón de Google
2. Popup de Google OAuth
3. Usuario selecciona cuenta
4. Se decodifica JWT token
5. Se guarda en Zustand + localStorage
6. Redirección a /dashboard
```

---

## 📊 Estado de Autenticación

### **authStore state:**
```javascript
{
  user: {
    uid: string,
    email: string,
    displayName: string,
    photoURL: string,
  } | null,
  isAuthenticated: boolean,
  isLoading: boolean,
  error: string | null,
}
```

### **Métodos disponibles:**
```javascript
const {
  user,
  isAuthenticated,
  isLoading,
  error,
  login,
  register,
  signInWithGoogle,
  loginWithGoogle,
  signOut,
  clearError,
} = useAuthStore();
```

---

## 🛡️ Protección de Rutas

Para proteger rutas que requieren autenticación:

```jsx
// Ejemplo: src/pages/Proyectos.jsx
if (!user) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-4">
          Inicia sesión para ver tus proyectos
        </h2>
        <Link to="/login">
          <Button variant="primary">Iniciar Sesión</Button>
        </Link>
      </div>
    </div>
  );
}
```

---

## 🔒 Manejo de Errores

### Errores de Login:
- `auth/user-not-found` → "Usuario no encontrado"
- `auth/wrong-password` → "Contraseña incorrecta"
- `auth/invalid-email` → "Email inválido"
- `auth/user-disabled` → "Usuario deshabilitado"

### Errores de Registro:
- `auth/email-already-in-use` → "El email ya está en uso"
- `auth/invalid-email` → "Email inválido"
- `auth/weak-password` → "La contraseña debe tener al menos 6 caracteres"

### Errores de Google OAuth:
- `auth/popup-closed-by-user` → "Popup cerrado por el usuario"
- `auth/cancelled-popup-request` → "Popup cancelado"

---

## 💾 Persistencia

El estado de autenticación se guarda en **localStorage** con la clave `urbi-auth-storage`.

Esto significa que:
- ✅ El usuario permanece logueado al recargar la página
- ✅ El usuario permanece logueado al cerrar y abrir el navegador
- ✅ Se sincroniza entre pestañas

---

## 🎯 Testing

### **Probar Registro:**
1. Ve a http://localhost:5173/login
2. Click en "¿No tienes cuenta? Regístrate"
3. Completa: nombre, email, contraseña
4. Click en "Crear cuenta"
5. Deberías ser redirigido a /dashboard

### **Probar Login:**
1. Ve a http://localhost:5173/login
2. Ingresa email y contraseña
3. Click en "Iniciar Sesión"
4. Deberías ser redirigido a /dashboard

### **Probar Google OAuth:**
1. Configura VITE_GOOGLE_CLIENT_ID
2. Ve a http://localhost:5173/login
3. Click en el botón de Google
4. Selecciona tu cuenta de Google
5. Deberías ser redirigido a /dashboard

---

## 📝 Notas Importantes

1. **Sin Google Client ID**: El botón de Google no aparecerá, pero el login con email/password funcionará normalmente.

2. **Sin Firebase configurado**: La app seguirá funcionando pero la autenticación no persistirá (solo local).

3. **Localhost vs Producción**:
   - Para producción, agrega tu dominio a los orígenes autorizados en Google Cloud Console
   - Actualiza Firebase con el dominio de producción

4. **Seguridad**:
   - Las contraseñas son manejadas por Firebase (hasheadas automáticamente)
   - Los tokens de Google son validados por Firebase
   - El estado se guarda en localStorage (no cookies por defecto)

---

## 🚀 Próximos Pasos (Opcionales)

1. **Forgot Password**: Agregar recuperación de contraseña
2. **Email Verification**: Verificación de email al registrarse
3. **Social Logins**: Facebook, Twitter, GitHub, etc.
4. **2FA**: Autenticación de dos factores
5. **Protected Routes Component**: Componente reutilizable para proteger rutas

---

**¡El sistema de autenticación está completamente implementado y listo para usar! 🎉**

*Basado en el código de AWS Cloud Clubs React*
