# 🚀 URBI.AI - Inicio Rápido

## ✅ El proyecto está listo para usar!

### 📋 Pasos Rápidos

#### 1. Instalar dependencias (si aún no lo hiciste)
```bash
cd urbi-ai
pnpm install
```

#### 2. Configurar variables de entorno

**Opción A: Solo para probar (sin Firebase ni Mapbox)**
```bash
cp .env.example .env
# El proyecto funcionará con tokens de ejemplo
```

**Opción B: Con Firebase y Mapbox funcionales**
```bash
cp .env.example .env
# Edita .env y agrega tus credenciales reales
```

#### 3. Iniciar el servidor de desarrollo
```bash
pnpm dev
```

#### 4. Abrir en el navegador
```
http://localhost:5173
```

---

## 🎯 Funcionalidades Disponibles

### Sin configurar Firebase/Mapbox:
- ✅ Landing page con animaciones
- ✅ Navegación entre páginas
- ✅ UI/UX completo
- ✅ Componentes interactivos
- ⚠️ El mapa mostrará error (requiere token de Mapbox)
- ⚠️ Login con Google no funcionará (requiere Firebase)

### Con Firebase y Mapbox configurados:
- ✅ Todas las funcionalidades completas
- ✅ Mapa interactivo de CDMX
- ✅ Autenticación con Google
- ✅ Guardar proyectos
- ✅ Todo funcional al 100%

---

## 🗺️ Navegación del Proyecto

### Página de Inicio
```
http://localhost:5173/
```
- Hero section con animación 3D
- Características de la plataforma
- Llamado a la acción

### Dashboard / Mapa
```
http://localhost:5173/dashboard
```
- Mapa interactivo de Mapbox
- 8 zonas de CDMX con datos
- Panel lateral con URBI Score
- Simulador de inversión

### Insights / Estadísticas
```
http://localhost:5173/insights
```
- KPIs principales
- Gráficos de plusvalía
- Top zonas por ROI
- Análisis multidimensional

### Mis Proyectos
```
http://localhost:5173/proyectos
```
- Lista de proyectos guardados
- Upload de documentos
- Gestión de simulaciones

---

## 🤖 Probar URBI Copilot

1. En cualquier página, verás un botón flotante en la esquina inferior derecha
2. Click en el botón del chat
3. Prueba estas preguntas:
   - "¿Dónde invertir 2M con buena plusvalía?"
   - "¿Cuáles son las zonas más seguras?"
   - "¿Qué zona tiene mejor ROI?"

---

## 🎨 Características del Diseño

### Paleta de Colores
- **Primary:** Azul Eléctrico (#5C8DFF)
- **Secondary:** Magenta Neón (#E846F8)
- **Accent:** Cyan (#00D9FF)

### Animaciones
- Three.js en la página de inicio
- Framer Motion en transiciones
- Hover effects en todos los componentes
- Gradientes animados

---

## 🔧 Comandos Útiles

```bash
# Desarrollo
pnpm dev

# Build para producción
pnpm build

# Preview del build
pnpm preview

# Linter
pnpm lint
```

---

## 📱 Responsive Design

El proyecto es completamente responsive:
- 📱 Mobile: 320px+
- 📱 Tablet: 768px+
- 💻 Desktop: 1024px+
- 🖥️ Large: 1280px+

---

## ⚡ Solución de Problemas Comunes

### Error: "Failed to resolve entry for package react-map-gl"
**Solución:** Ya está solucionado. Usamos react-map-gl v7.1.7

### Mapa no se muestra
**Causa:** Falta token de Mapbox
**Solución:**
1. Ve a https://www.mapbox.com
2. Crea una cuenta
3. Copia tu token
4. Agrégalo en `.env` como `VITE_MAPBOX_TOKEN`

### Login con Google no funciona
**Causa:** Firebase no configurado
**Solución:**
1. Ve a https://console.firebase.google.com
2. Crea un proyecto
3. Habilita Authentication > Google
4. Copia las credenciales a `.env`

### Puerto 5173 ocupado
El servidor automáticamente usará el siguiente puerto disponible (5174, 5175, etc.)

---

## 📚 Documentación Completa

Para más detalles, consulta:
- **README.md** - Documentación completa del proyecto
- **SETUP.md** - Guía detallada de configuración
- **PROYECTO_COMPLETADO.md** - Resumen técnico completo

---

## 🎯 Demo Rápida (sin configuración)

Quieres ver el proyecto funcionando sin configurar nada?

1. `pnpm install`
2. `pnpm dev`
3. Ve a `http://localhost:5173`
4. Navega por:
   - Landing page (/)
   - Insights (/insights)
   - Ver componentes UI

*Nota: El mapa y el login requieren configuración de APIs*

---

## ✨ Datos de Ejemplo

El proyecto viene con datos simulados de 8 colonias de CDMX:

1. **Polanco** - URBI Score: 92
2. **Roma Norte** - URBI Score: 88
3. **Condesa** - URBI Score: 87
4. **Del Valle** - URBI Score: 86
5. **Santa Fe** - URBI Score: 85
6. **Coyoacán** - URBI Score: 83
7. **Narvarte** - URBI Score: 81
8. **Juárez** - URBI Score: 84

---

## 🚀 Siguiente Paso Recomendado

### Para el Hackathon:
1. Configura solo Mapbox (más rápido)
2. Presenta el proyecto con datos simulados
3. Demuestra todas las funcionalidades

### Para Producción:
1. Configura Firebase completo
2. Conecta APIs reales de datos
3. Implementa backend con FastAPI
4. Despliega a Firebase Hosting

---

## 📞 ¿Necesitas Ayuda?

Revisa los archivos de documentación:
- Errores comunes → **SETUP.md**
- Arquitectura → **PROYECTO_COMPLETADO.md**
- Setup detallado → **README.md**

---

**¡Listo para demostrar URBI.AI! 🎉**

*Invierte con inteligencia. Vive con datos.*
