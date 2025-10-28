// =============================
// 🔥 URBI.AI - Firebase Config
// =============================

import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// =====================================================
// 🧩 Configuración del proyecto Firebase (URBI.AI)
// =====================================================
// Puedes mantener las variables en .env o directamente aquí (ya funcional)
const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY ||
    "AIzaSyDXiYTHGrnmQkaKwnJGme-BlkKZMcCCY1E",
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ||
    "studio-52080045-42696.firebaseapp.com",
  projectId:
    import.meta.env.VITE_FIREBASE_PROJECT_ID || "studio-52080045-42696",
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ||
    "studio-52080045-42696.firebasestorage.app",
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "90771965779",
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ||
    "1:90771965779:web:d931d37a8b53620da003a6",
};

// =====================================================
// 🚀 Inicializar Firebase
// =====================================================
const app = initializeApp(firebaseConfig);

// =====================================================
// 🔐 Autenticación
// =====================================================
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Mantiene la sesión incluso si el usuario recarga la página
setPersistence(auth, browserLocalPersistence)
  .then(() => console.log("✅ Firebase Auth persistencia: local"))
  .catch((error) =>
    console.error("⚠️ Error al configurar persistencia:", error)
  );

// =====================================================
// 🗂️ Base de Datos (Firestore)
// =====================================================
export const db = getFirestore(app);

// =====================================================
// ☁️ Almacenamiento (para imágenes, PDFs, etc.)
// =====================================================
export const storage = getStorage(app);

// =====================================================
// 📤 Export default
// =====================================================
export default app;
