# 📋 URBI.AI - Documentación Completa del Proyecto

## 🎯 ¿Qué es URBI.AI?

URBI.AI es una plataforma web de análisis geo-financiero para decisiones de inversión inmobiliaria en la Ciudad de México (CDMX). Utiliza inteligencia artificial y visualización de datos para ayudar a inversionistas y desarrolladores a tomar decisiones informadas sobre dónde invertir, construir o vivir.

---

## 🛠️ Stack Tecnológico

### **Frontend Framework**
- **React 19.1.1** - Biblioteca de UI con JavaScript (NO TypeScript)
- **Vite 7.1.11** - Build tool y dev server ultra-rápido
- **React Router DOM 7.9.4** - Navegación entre páginas

### **Gestor de Paquetes**
- **pnpm** - Instalación y gestión de dependencias (⚠️ IMPORTANTE: usar pnpm, NO npm)

### **Estilos**
- **Tailwind CSS 3.4.18** - Framework CSS utility-first
- **Framer Motion 12.23.24** - Animaciones y transiciones fluidas
- **PostCSS 8.5.6** + **Autoprefixer** - Procesamiento de CSS

### **Visualización 3D y Mapas**
- **Three.js 0.180.0** - Animación 3D en WebGL para el hero
- **@react-three/fiber 9.4.0** - React renderer para Three.js
- **@react-three/drei 10.7.6** - Helpers para Three.js
- **Leaflet 1.9.4** - Mapas interactivos
- **React Leaflet 5.0.0** - Componentes React para Leaflet
- **OpenStreetMap** - Tiles de mapas (sin API key necesaria)

### **Gráficos y Visualización de Datos**
- **Recharts 3.3.0** - Librería de gráficos para React
  - Line charts (plusvalía histórica)
  - Bar charts (top zonas)
  - Radar charts (análisis multidimensional)

### **Backend y Autenticación**
- **Firebase 12.4.0** - Backend-as-a-Service
  - Firebase Authentication (email/password + Google OAuth)
  - Cloud Firestore (base de datos NoSQL)
  - Firebase Storage (almacenamiento de archivos)
- **@react-oauth/google 0.12.2** - Botón de Google OAuth integrado

### **Gestión de Estado**
- **Zustand 5.0.8** - State management ligero
- **Middleware persist** - Persistencia en localStorage

### **UI Components**
- **Lucide React 0.546.0** - Iconos SVG modernos
- **clsx 2.1.1** + **tailwind-merge 3.3.1** - Utilidades para clases CSS

---

## 🎨 Paleta de Colores

### **Colores Principales** (definidos en `tailwind.config.js`)

```javascript
{
  colors: {
    // Fondos
    background: '#0a0a0a',        // Negro principal
    'background-card': '#1a1a1a', // Fondo de tarjetas (gris muy oscuro)

    // Colores de marca
    primary: '#5C8DFF',    // Azul Eléctrico (principal)
    secondary: '#E846F8',  // Magenta Neón (acento fuerte)
    accent: '#00D9FF',     // Cyan (acento complementario)

    // Textos
    text: '#ffffff',              // Blanco (por defecto)
    'text-muted': '#a0a0a0',     // Gris claro (textos secundarios)
  }
}
```

### **Uso de Colores**
- **Primary (Azul #5C8DFF)**: Botones principales, links, highlights
- **Secondary (Magenta #E846F8)**: Gradientes, elementos de acento
- **Accent (Cyan #00D9FF)**: Indicadores, badges, elementos interactivos
- **Fondos oscuros**: Estilo dark mode por defecto
- **Gradientes**: Combinaciones de primary → secondary → accent

---

## 📁 Estructura del Proyecto

```
urbi-ai/
├── public/                    # Archivos estáticos
├── src/
│   ├── components/
│   │   ├── 3d/
│   │   │   └── UrbiScene.jsx           # Animación 3D con Three.js
│   │   ├── chat/
│   │   │   └── UrbiCopilot.jsx         # Chatbot AI flotante
│   │   ├── layout/
│   │   │   └── Header.jsx              # Barra de navegación superior
│   │   ├── map/
│   │   │   ├── MapComponent.jsx        # Mapa interactivo con Leaflet
│   │   │   ├── ZonePanel.jsx           # Panel lateral con info de zona
│   │   │   └── SimulatorModal.jsx      # Modal de simulación de inversión
│   │   └── ui/
│   │       ├── Button.jsx              # Componente de botón reutilizable
│   │       ├── Card.jsx                # Componente de tarjeta
│   │       ├── GradientText.jsx        # Texto con gradiente animado
│   │       ├── Input.jsx               # Input de formulario
│   │       ├── AnimatedCard.jsx        # Tarjeta con animación
│   │       └── index.js                # Exportaciones centralizadas
│   ├── config/
│   │   └── firebase.js                 # Configuración de Firebase
│   ├── pages/
│   │   ├── Home.jsx                    # Landing page
│   │   ├── Login.jsx                   # Página de autenticación
│   │   ├── Dashboard.jsx               # Mapa principal con zonas
│   │   ├── Insights.jsx                # Panel de estadísticas y gráficos
│   │   └── Proyectos.jsx               # Gestión de proyectos del usuario
│   ├── store/
│   │   └── authStore.js                # Estado global de autenticación (Zustand)
│   ├── App.jsx                         # Componente raíz con rutas
│   ├── main.jsx                        # Entry point de la aplicación
│   └── index.css                       # Estilos globales y Tailwind
├── .env.example                        # Variables de entorno de ejemplo
├── tailwind.config.js                  # Configuración de Tailwind
├── postcss.config.js                   # Configuración de PostCSS
├── vite.config.js                      # Configuración de Vite
├── package.json                        # Dependencias del proyecto
├── AUTENTICACION_COMPLETA.md           # Documentación de autenticación
└── PROYECTO_URBI_AI.md                 # Este archivo
```

---

## 🗺️ Arquitectura de Rutas

```javascript
/ (Home)                  → Landing page con animación 3D
/login                    → Autenticación (email/password + Google)
/dashboard                → Mapa interactivo con 8 zonas de CDMX
/insights                 → Estadísticas y gráficos
/proyectos                → Gestión de proyectos (requiere auth)
```

---

## 📊 Funcionalidades Principales

### **1. Landing Page (Home)**
- **Hero Section** con animación 3D de Three.js
  - Esfera central pulsante
  - 300 partículas cúbicas flotantes (70% azules, 30% magentas)
  - 2 anillos rotatorios
  - 5 cubos flotantes en órbita
  - Grid floor estilo cyberpunk
  - Interactividad con mouse (parallax, dispersión de partículas)
- **Features Section** con 4 cards animadas:
  - Plusvalía
  - Seguridad
  - Servicios
  - ROI Predictor
- **How it Works** con 3 pasos
- **CTA Section** con gradiente animado

### **2. Sistema de Autenticación**
- **Registro con email/password** (Firebase)
  - Validación de email
  - Contraseña mínima 6 caracteres
  - Actualización de perfil con nombre
- **Login con email/password**
- **Login con Google OAuth** (2 métodos):
  - Firebase popup (`signInWithPopup`)
  - @react-oauth/google con botón visual
- **Estado persistente** en localStorage
- **Mensajes de error** en español
- **Show/hide password** toggle
- **Redirección automática** a dashboard tras login

### **3. Dashboard (Mapa Interactivo)**
- **8 Zonas de CDMX** con datos reales:
  1. **Polanco** - Score 92 (Excelente)
  2. **Roma Norte** - Score 88 (Excelente)
  3. **Condesa** - Score 87 (Excelente)
  4. **Santa Fe** - Score 86 (Excelente)
  5. **Del Valle** - Score 86 (Excelente)
  6. **Coyoacán** - Score 83 (Muy Buena)
  7. **Narvarte** - Score 78 (Muy Buena)
  8. **Juárez** - Score 75 (Muy Buena)

- **Marcadores personalizados** en forma de pin con score
- **Color-coding por score**:
  - 85-100: Azul (#5C8DFF)
  - 75-84: Cyan (#00D9FF)
  - 65-74: Magenta (#E846F8)
- **Círculos de influencia** de 800m de radio
- **Popups informativos** con datos de cada zona
- **Panel lateral (ZonePanel)** con:
  - URBI Score grande
  - Precio promedio por m²
  - 4 indicadores con barras de progreso:
    - Plusvalía
    - Seguridad
    - Servicios
    - Conectividad
  - Puntos destacados
  - Botón "Simular Inversión"
  - Recomendación AI

### **4. Simulador de Inversión**
- **Modal interactivo** con formulario:
  - Monto de inversión
  - Años de proyección (1-10)
  - Tipo de financiamiento (Contado/Crédito)
- **Cálculo automático de**:
  - ROI estimado
  - Ganancia proyectada
  - Valor final
  - Apreciación total
- **Gráfico de área** (Recharts) mostrando crecimiento
- **Sugerencias de crédito** si aplica

### **5. Panel de Insights**
- **4 KPIs principales**:
  - Plusvalía promedio: +12.5%
  - Índice de seguridad: 84/100
  - Zonas analizadas: 150+
  - ROI promedio: 14.2%
- **Gráfico de línea**: Plusvalía histórica (6 meses)
- **Gráfico de barras**: Top 5 zonas por ROI
- **Gráfico radar**: Análisis multidimensional (5 indicadores)
- **Sección de zonas emergentes**

### **6. URBI Copilot (Chatbot AI)**
- **Botón flotante** en esquina inferior derecha
- **Modal chat** responsive:
  - Desktop: Ventana 400px en esquina
  - Mobile: Bottom sheet 85% viewport con backdrop
- **Preguntas sugeridas** en grid
- **Respuestas contextuales** sobre inversión
- **Animación de typing** (3 puntos saltando)
- **Historial de conversación**

### **7. Gestión de Proyectos**
- **Protección por autenticación**
- **Carga de archivos** (PDF, imágenes)
- **Lista de proyectos** del usuario
- **Metadatos**: nombre, fecha, tamaño
- **Funcionalidad de eliminación**

---

## 🎭 Animaciones y Efectos

### **Framer Motion**
- **Page transitions**: fade-in con scale
- **Scroll animations**: elementos aparecen al entrar en viewport
- **Hover effects**: scale, rotate en cards
- **Stagger animations**: delay secuencial en listas

### **Three.js (Animación 3D)**
- **Rotación continua** de esfera y anillos
- **Pulsación de escala** con seno/coseno
- **Distorsión de vértices** en esfera
- **Partículas flotantes** con física
- **Dispersión con mouse** (partículas se alejan)
- **Parallax de cámara** sigue el mouse
- **Luces dinámicas** con intensidad variable
- **60 FPS** optimizado con requestAnimationFrame

### **Gradientes Animados**
```css
@keyframes gradient {
  0%, 100% { background-position: 0% 50% }
  50% { background-position: 100% 50% }
}
```

---

## 🔐 Configuración de Firebase

### **Variables de Entorno (.env)**
```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Opcional - para botón de Google OAuth
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
```

### **Servicios Habilitados**
1. **Firebase Authentication**:
   - Email/Password provider
   - Google provider
2. **Cloud Firestore** (base de datos)
3. **Cloud Storage** (archivos de proyectos)

---

## 📱 Responsive Design

### **Breakpoints de Tailwind**
```javascript
sm: 640px   // Tablet pequeña
md: 768px   // Tablet
lg: 1024px  // Desktop pequeño
xl: 1280px  // Desktop grande
2xl: 1536px // Pantallas muy grandes
```

### **Estrategia Mobile-First**
- Diseño base para mobile (320px+)
- Breakpoints progresivos con `sm:`, `md:`, `lg:`
- Grids responsivos: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`
- Padding/margin adaptativos: `p-4 sm:p-6 lg:p-8`
- Text sizes escalables: `text-sm sm:text-base lg:text-lg`

### **Componentes Adaptativos**
- **Header**: Navegación oculta en mobile, visible en tablet+
- **Chat**: Bottom sheet en mobile, floating window en desktop
- **ZonePanel**: Full width en mobile, sidebar en desktop
- **Cards**: Stack vertical en mobile, grid horizontal en desktop
- **Charts**: Altura adaptativa (250px → 400px)

---

## 🚀 Scripts de Desarrollo

```bash
# Instalar dependencias (usar pnpm)
pnpm install

# Modo desarrollo (http://localhost:5173)
pnpm run dev

# Build para producción
pnpm run build

# Preview del build
pnpm run preview

# Linter
pnpm run lint
```

---

## 📦 Dependencias Clave

### **Producción**
```json
{
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-router-dom": "^7.9.4",
  "firebase": "^12.4.0",
  "zustand": "^5.0.8",
  "@react-oauth/google": "^0.12.2",
  "three": "^0.180.0",
  "@react-three/fiber": "^9.4.0",
  "@react-three/drei": "^10.7.6",
  "leaflet": "^1.9.4",
  "react-leaflet": "^5.0.0",
  "recharts": "^3.3.0",
  "framer-motion": "^12.23.24",
  "lucide-react": "^0.546.0",
  "clsx": "^2.1.1",
  "tailwind-merge": "^3.3.1"
}
```

### **Desarrollo**
```json
{
  "vite": "^7.1.7",
  "@vitejs/plugin-react": "^5.0.4",
  "tailwindcss": "^3.4.18",
  "postcss": "^8.5.6",
  "autoprefixer": "^10.4.21",
  "eslint": "^9.36.0"
}
```

---

## 🎯 Datos de las Zonas

### **Estructura de Datos**
```javascript
{
  id: number,
  nombre: string,
  urbi_score: number,        // 0-100
  lat: number,               // Coordenadas
  lng: number,
  precio_promedio: number,   // MXN por m²
  plusvalia: number,         // 0-100
  seguridad: number,         // 0-100
  servicios: number,         // 0-100
  conectividad: number,      // 0-100
  color: string              // Para el marcador
}
```

### **Ejemplo: Polanco**
```javascript
{
  id: 1,
  nombre: "Polanco",
  urbi_score: 92,
  lat: 19.4326,
  lng: -99.1915,
  precio_promedio: 65000,
  plusvalia: 85,
  seguridad: 90,
  servicios: 95,
  conectividad: 98,
  color: "#5C8DFF"
}
```

---

## 🔄 Flujo de Usuario

### **1. Primera Visita**
```
Landing Page → Ver features → Click "Iniciar Sesión"
→ Login Page → Registro con email o Google
→ Dashboard (ya autenticado)
```

### **2. Usuario Registrado**
```
Landing Page → Auto-login desde localStorage
→ Click "Entrar al Mapa" → Dashboard
```

### **3. Análisis de Zona**
```
Dashboard → Click en marcador del mapa
→ Se abre ZonePanel → Ver indicadores
→ Click "Simular Inversión" → Modal con formulario
→ Ingresar datos → Ver proyección con gráfico
```

### **4. Consultar Insights**
```
Header → Click "Insights" → Ver KPIs y gráficos
→ Analizar tendencias → Identificar oportunidades
```

### **5. Usar Chatbot**
```
Click en botón flotante → Se abre chat
→ Hacer pregunta o usar pregunta sugerida
→ Recibir respuesta contextual
```

---

## 🎨 Sistema de Diseño

### **Tipografía**
- Font family: Sistema (sans-serif)
- Tamaños: `text-xs` a `text-7xl`
- Weights: `font-normal`, `font-semibold`, `font-bold`

### **Espaciado**
- Padding: `p-{n}` donde n = 0, 1, 2, 3, 4, 6, 8, 10, 12...
- Margin: `m-{n}`
- Gap: `gap-{n}`

### **Bordes**
- Radius: `rounded-lg` (8px), `rounded-xl` (12px), `rounded-2xl` (16px)
- Border color: `border-primary/10` (10% opacidad)

### **Sombras**
- `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`

### **Efectos Hover**
```css
hover:scale-105       /* Escala al 105% */
hover:opacity-90      /* 90% opacidad */
hover:bg-primary/10   /* Fondo con 10% opacidad */
transition-all        /* Anima todas las propiedades */
```

---

## ⚡ Optimizaciones

### **Rendimiento**
- **Code splitting** automático con Vite
- **Lazy loading** de componentes pesados
- **Memoización** de geometrías y materiales en Three.js
- **Instanced rendering** para 300 partículas (muy eficiente)
- **PixelRatio limitado** a 2 para mejor FPS
- **Debounce** en eventos de mouse

### **Bundle Size**
- Vite optimiza automáticamente
- Tree-shaking de dependencias no usadas
- Minificación en producción

### **Carga**
- **Fast Refresh** en desarrollo (hot reload instantáneo)
- **Pre-bundling** de dependencias con esbuild
- **CSS purging** de Tailwind (solo clases usadas)

---

## 🐛 Debugging

### **React DevTools**
- Inspeccionar árbol de componentes
- Ver estado de Zustand store
- Timing de renders

### **Three.js Debugging**
```javascript
console.log("CloudSceneThree: Initializing scene...")
console.log("CloudSceneThree: Container dimensions:", { width, height })
console.log("CloudSceneThree: Animation running, frame:", frameCount)
```

### **Logs de Autenticación**
- Errores traducidos a español en `authStore.js`
- Console logs para debugging de Firebase

---

## 📝 Mejores Prácticas Implementadas

### **React**
- ✅ Hooks correctos (useState, useEffect, useRef, useMemo)
- ✅ No props drilling (Zustand para estado global)
- ✅ Componentes reutilizables en `/components/ui`
- ✅ Separación de concerns (pages, components, store, config)

### **CSS/Tailwind**
- ✅ Mobile-first responsive design
- ✅ Utility classes consistentes
- ✅ Custom config en `tailwind.config.js`
- ✅ No inline styles (excepto Three.js canvas)

### **Firebase**
- ✅ Variables de entorno para keys
- ✅ Cleanup de listeners en useEffect
- ✅ Error handling en español
- ✅ Persistencia con middleware

### **Three.js**
- ✅ Cleanup completo al desmontar
- ✅ Dispose de geometrías y materiales
- ✅ requestAnimationFrame cancelado
- ✅ Event listeners removidos

---

## 🔮 Próximas Mejoras Sugeridas

### **Funcionalidades**
- [ ] Recuperación de contraseña
- [ ] Verificación de email
- [ ] Autenticación 2FA
- [ ] Más proveedores OAuth (Facebook, Twitter)
- [ ] Filtros avanzados en mapa
- [ ] Comparación de zonas lado a lado
- [ ] Exportar reportes PDF
- [ ] Notificaciones push
- [ ] Modo claro/oscuro toggle

### **Datos**
- [ ] Integración con API de datos reales de CDMX
- [ ] Actualización de precios en tiempo real
- [ ] Más zonas (150+ colonias)
- [ ] Histórico de precios más extenso
- [ ] Predicciones con ML

### **UI/UX**
- [ ] Tour guiado para nuevos usuarios
- [ ] Modo presentación para inversores
- [ ] Guardado de búsquedas favoritas
- [ ] Compartir análisis por link
- [ ] Dashboard personalizable

---

## 📞 Soporte y Recursos

### **Documentación Oficial**
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Three.js](https://threejs.org/docs/)
- [Leaflet](https://leafletjs.com/)
- [Firebase](https://firebase.google.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Recharts](https://recharts.org/)

### **Archivos de Referencia**
- `AUTENTICACION_COMPLETA.md` - Guía detallada del sistema de auth
- `.env.example` - Plantilla de variables de entorno
- `package.json` - Lista completa de dependencias

---

## 🏆 Características Destacadas

### **✨ Lo que hace único a URBI.AI**

1. **Animación 3D Inmersiva**
   - Único en su tipo para plataformas inmobiliarias
   - 300 partículas interactivas con el mouse
   - Estética cyberpunk/neón moderna

2. **Mapas Interactivos Avanzados**
   - Marcadores personalizados con scores visibles
   - Círculos de influencia por zona
   - Popups informativos instantáneos

3. **Simulador de Inversión en Tiempo Real**
   - Cálculos automáticos de ROI
   - Visualización con gráficos
   - Sugerencias de financiamiento

4. **Chatbot AI Contextual**
   - Respuestas específicas sobre inversión
   - Interfaz modal moderna
   - Preguntas sugeridas inteligentes

5. **Análisis de Datos Multidimensional**
   - 4 indicadores clave por zona
   - Gráficos interactivos (Recharts)
   - Tendencias históricas

6. **Autenticación Flexible**
   - Email/password tradicional
   - Google OAuth con un click
   - Persistencia automática

7. **Diseño Dark Mode Nativo**
   - Paleta de colores neón moderna
   - Alto contraste para legibilidad
   - Gradientes animados

8. **100% Responsive**
   - Mobile-first approach
   - Adaptación perfecta a todos los dispositivos
   - Touch-friendly en mobile

---

**🚀 URBI.AI - Invierte con Inteligencia. Vive con Datos.**

*Versión: 1.0.0*
*Última actualización: 2025*
