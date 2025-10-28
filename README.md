# URBI.AI 🌆

**Predice dónde invertir, construir o vivir. Conecta tus decisiones con datos reales.**

URBI.AI es una plataforma inteligente de análisis geofinanciero que ayuda a tomar decisiones de inversión inmobiliaria en la CDMX, combinando datos de plusvalía, seguridad, servicios, y acceso a crédito.

![URBI.AI Banner](./public/banner.png)

## 🚀 Características

### 🗺️ Mapa de Oportunidades
- Visualización interactiva de colonias con **URBI Score**
- Heatmap de zonas con mejores indicadores
- Información detallada de cada colonia

### 📊 Simulador de Inversión
- Cálculo de ROI proyectado
- Análisis de rentabilidad
- Gráficos de crecimiento
- Sugerencias de créditos

### 🤖 URBI Copilot
- Chat conversacional con IA
- Recomendaciones personalizadas
- Análisis de zonas en lenguaje natural

### 📈 Panel de Insights
- Estadísticas del mercado inmobiliario
- Top zonas por ROI
- Análisis multidimensional
- Zonas emergentes

### 💼 Mis Proyectos
- Guardar simulaciones
- Subir documentos y planos
- Gestión de proyectos de inversión

## 🛠️ Stack Tecnológico

- **Frontend:** React 19 + Vite
- **Styling:** Tailwind CSS
- **Animaciones:** Framer Motion + Three.js
- **Mapas:** Mapbox GL + React Map GL
- **Gráficos:** Recharts
- **Backend:** Firebase (Auth, Firestore, Storage)
- **Estado:** Zustand
- **Routing:** React Router DOM

## 📦 Instalación

### Prerrequisitos

- Node.js 18+
- pnpm (recomendado) o npm

### Pasos

1. **Clonar el repositorio**

```bash
git clone <repository-url>
cd urbi-ai
```

2. **Instalar dependencias**

```bash
pnpm install
```

3. **Configurar variables de entorno**

Copia el archivo `.env.example` a `.env` y completa las credenciales:

```bash
cp .env.example .env
```

**Firebase:**
- Crea un proyecto en [Firebase Console](https://console.firebase.google.com/)
- Habilita Authentication (Google Sign-In)
- Habilita Firestore Database
- Habilita Storage
- Copia las credenciales al archivo `.env`

**Mapbox:**
- Crea una cuenta en [Mapbox](https://www.mapbox.com/)
- Genera un Access Token
- Agrégalo a `.env`

4. **Ejecutar en desarrollo**

```bash
pnpm dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🔥 Firebase Setup

### 1. Crear proyecto en Firebase

```bash
# Instalar Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Inicializar proyecto
firebase init
```

### 2. Configurar Firestore

Crea las siguientes colecciones:

**`zonas`** - Información de colonias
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

**`proyectos`** - Proyectos de usuarios
```json
{
  "userId": "user_id",
  "nombre": "Proyecto X",
  "zona": "Roma Norte",
  "monto": 2000000,
  "roi": 18,
  "fecha": "2025-01-15",
  "archivoUrl": "storage_url"
}
```

### 3. Configurar Storage Rules

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /proyectos/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 🗺️ Mapbox Setup

1. Regístrate en [Mapbox](https://account.mapbox.com/auth/signup/)
2. Ve a [Access Tokens](https://account.mapbox.com/access-tokens/)
3. Crea un nuevo token o usa el token por defecto
4. Copia el token a `VITE_MAPBOX_TOKEN` en `.env`

## 📂 Estructura del Proyecto

```
urbi-ai/
├── src/
│   ├── components/
│   │   ├── 3d/              # Componentes Three.js
│   │   ├── chat/            # URBI Copilot
│   │   ├── layout/          # Header, Footer
│   │   ├── map/             # Mapa y componentes relacionados
│   │   └── ui/              # Componentes UI reutilizables
│   ├── config/              # Configuración (Firebase)
│   ├── hooks/               # Custom hooks
│   ├── pages/               # Páginas de la app
│   ├── services/            # Servicios (API calls)
│   ├── store/               # Estado global (Zustand)
│   ├── utils/               # Utilidades
│   ├── App.jsx              # Componente principal
│   ├── main.jsx             # Entry point
│   └── index.css            # Estilos globales
├── public/                  # Assets estáticos
├── .env.example             # Template de variables de entorno
├── tailwind.config.js       # Configuración Tailwind
├── vite.config.js           # Configuración Vite
└── package.json
```

## 🎨 Paleta de Colores

```css
--primary: #5C8DFF    /* Azul Eléctrico */
--secondary: #E846F8  /* Magenta Neón */
--accent: #00D9FF     /* Cyan */
--background: #0a0a0a /* Negro */
--background-card: #1a1a1a
--text: #ffffff
--text-muted: #a0a0a0
```

## 🚢 Build para Producción

```bash
pnpm build
```

Los archivos optimizados estarán en `/dist`

## 🧪 Testing

```bash
pnpm test
```

## 📝 Variables de Entorno

```env
# Firebase
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

# Mapbox
VITE_MAPBOX_TOKEN=
```

## 🤝 Contribuir

Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea tu Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la Branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 👥 Equipo

Desarrollado para Mexathon 2025

## 🙏 Agradecimientos

- [Mapbox](https://www.mapbox.com/) por los mapas
- [Firebase](https://firebase.google.com/) por el backend
- [Three.js](https://threejs.org/) por las animaciones 3D
- [Recharts](https://recharts.org/) por los gráficos

---

**Invierte con inteligencia. Vive con datos.** 🚀
