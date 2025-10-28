# URBI.AI - Guía de Configuración Rápida

## 🚀 Quick Start

### 1. Instalar Dependencias

```bash
pnpm install
```

### 2. Configurar Variables de Entorno

```bash
cp .env.example .env
```

Edita `.env` y completa las credenciales de Firebase y Mapbox.

### 3. Ejecutar Proyecto

```bash
pnpm dev
```

El proyecto estará disponible en `http://localhost:5173` (o el puerto que esté disponible).

## 📝 Configuración de Firebase

### Paso 1: Crear Proyecto

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Click en "Agregar proyecto"
3. Sigue el asistente de configuración

### Paso 2: Habilitar Authentication

1. En el panel de Firebase, ve a **Authentication**
2. Click en "Comenzar"
3. Habilita **Google** como proveedor de autenticación
4. Configura el correo de soporte

### Paso 3: Crear Firestore Database

1. Ve a **Firestore Database**
2. Click en "Crear base de datos"
3. Selecciona "Modo de prueba" para desarrollo
4. Elige una ubicación

### Paso 4: Habilitar Storage

1. Ve a **Storage**
2. Click en "Comenzar"
3. Acepta las reglas de seguridad predeterminadas

### Paso 5: Obtener Credenciales

1. Ve a **Configuración del proyecto** (ícono de engranaje)
2. En la sección "Tus apps", click en el ícono web `</>`
3. Registra tu app
4. Copia las credenciales al archivo `.env`

```env
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu-proyecto
VITE_FIREBASE_STORAGE_BUCKET=tu-proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

## 🗺️ Configuración de Mapbox

### Paso 1: Crear Cuenta

1. Ve a [Mapbox](https://account.mapbox.com/auth/signup/)
2. Crea una cuenta gratuita

### Paso 2: Obtener Access Token

1. Ve a tu [Dashboard](https://account.mapbox.com/)
2. Copia el "Default public token"
3. O crea un nuevo token en [Access tokens](https://account.mapbox.com/access-tokens/)

### Paso 3: Agregar Token

Agrega el token a tu `.env`:

```env
VITE_MAPBOX_TOKEN=pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjbHh4eHh4eHgweHh4Mm5wYWJjZGVmZ2hpIn0.demo
```

## 📊 Datos de Ejemplo (Opcional)

Para poblar Firestore con datos de ejemplo:

### Colección: `zonas`

```json
{
  "nombre": "Polanco",
  "lat": 19.4326,
  "lng": -99.1909,
  "urbi_score": 92,
  "plusvalia": 85,
  "seguridad": 90,
  "servicios": 95,
  "conectividad": 88,
  "precio_promedio": 65000
}
```

Repite para:

- Roma Norte
- Condesa
- Santa Fe
- Coyoacán
- Del Valle
- Narvarte
- Juárez

## ✅ Verificar Instalación

1. Verifica que el servidor esté corriendo
2. Abre `http://localhost:5173`
3. Deberías ver la página de inicio de URBI.AI
4. Click en "Iniciar con Google" para probar la autenticación
5. Navega a "/dashboard" para ver el mapa

## 🔧 Troubleshooting

### Error: "Failed to resolve entry for package react-map-gl"

Ya está configurado en `vite.config.js`. Si persiste:

```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Error: Firebase no inicializado

Verifica que:

1. Las variables de entorno estén correctas
2. El archivo `.env` esté en la raíz del proyecto
3. Hayas reiniciado el servidor después de modificar `.env`

### Mapbox no muestra el mapa

1. Verifica que el token sea válido
2. Revisa la consola del navegador por errores
3. Asegúrate de tener conexión a internet

## 📁 Estructura Final

```
urbi-ai/
├── .env                          # ✅ Configurado
├── .env.example
├── src/
│   ├── config/
│   │   └── firebase.js           # ✅ Configurado
│   ├── components/
│   │   ├── 3d/                   # ✅ UrbiScene
│   │   ├── chat/                 # ✅ UrbiScen
│   │   ├── layout/               # ✅ Header
│   │   ├── map/                  # ✅ Map, ZonePanel, SimulatorModal
│   │   └── ui/                   # ✅ Button, Card, etc.
│   ├── pages/
│   │   ├── Home.jsx              # ✅ Landing
│   │   ├── Dashboard.jsx         # ✅ Mapa principal
│   │   ├── Insights.jsx          # ✅ Estadísticas
│   │   └── Proyectos.jsx         # ✅ Mis proyectos
│   ├── store/
│   │   └── authStore.js          # ✅ Zustand auth
│   └── App.jsx                   # ✅ Router configurado
└── README.md                     # ✅ Documentación completa
```

## 🎯 Próximos Pasos

1. **Conectar API real de datos**

   - INEGI para datos demográficos
   - Datos Abiertos CDMX para seguridad
   - Google Places API para servicios

2. **Implementar backend real**

   - FastAPI para scoring
   - n8n para automatizaciones
   - OpenAI API para el copilot

3. **Deploy**
   - Firebase Hosting
   - Vercel
   - Netlify

## 📞 Soporte

Si tienes problemas con la configuración:

1. Revisa el `README.md` completo
2. Consulta la documentación oficial:
   - [Firebase Docs](https://firebase.google.com/docs)
   - [Mapbox Docs](https://docs.mapbox.com/)
   - [Vite Docs](https://vitejs.dev/)

---

¡Listo! Ya puedes empezar a desarrollar URBI.AI 🚀
