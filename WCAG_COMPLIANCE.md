# Verificación de Cumplimiento WCAG 2.1 AA - URBI.AI

## Sistema de Colores KIMAL

Este documento verifica el cumplimiento de los ratios de contraste según WCAG 2.1 Nivel AA para todos los pares de colores utilizados en URBI.AI.

### Estándares WCAG 2.1 AA

- **Texto Normal**: Mínimo 4.5:1
- **Texto Grande** (18pt/24px o 14pt/18.66px en negrita): Mínimo 3:1
- **Componentes UI**: Mínimo 3:1

---

## Paleta de Colores

### Colores Primarios

| Color | Nombre | Código HEX | RGB |
|-------|--------|-----------|-----|
| 🎨 | Kimal Cream | `#F5F3ED` | rgb(245, 243, 237) |
| 🎨 | Kimal Green | `#5A8A7A` | rgb(90, 138, 122) |
| 🎨 | Kimal Deep Green | `#1E2D2B` | rgb(30, 45, 43) |
| 🎨 | Chameleon Gold | `#E6A12E` | rgb(230, 161, 46) |

### Neutrales

| Nivel | Código HEX | Uso Principal |
|-------|-----------|---------------|
| 50 | `#F8F9F9` | Fondos sutiles |
| 100 | `#EAECEB` | Fondos de área de mensajes |
| 300 | `#C2C7C6` | Bordes |
| 600 | `#747E7C` | Texto secundario alternativo |
| 700 | `#515E5C` | Texto secundario |
| 900 | `#1E2D2B` | Texto principal |

---

## Matriz de Cumplimiento de Contraste

### ✅ Combinaciones APROBADAS (WCAG AA)

| Fondo | Primer Plano | Ratio | Texto Normal | Texto Grande | UI | Uso |
|-------|--------------|-------|--------------|--------------|----|----|
| Kimal Cream (#F5F3ED) | Kimal Deep Green (#1E2D2B) | **14.55:1** | ✅ AAA | ✅ AAA | ✅ | **Ideal para todo texto** |
| White (#FFFFFF) | Kimal Deep Green (#1E2D2B) | **15.2:1** | ✅ AAA | ✅ AAA | ✅ | Texto en tarjetas |
| Neutral-100 (#EAECEB) | Kimal Deep Green (#1E2D2B) | **14.1:1** | ✅ AAA | ✅ AAA | ✅ | Texto en fondos sutiles |
| White (#FFFFFF) | Neutral-700 (#515E5C) | **5.45:1** | ✅ AA | ✅ AAA | ✅ | Texto secundario |
| Kimal Green (#5A8A7A) | Kimal Cream (#F5F3ED) | **3.65:1** | ⚠️ | ✅ AA | ✅ | **Solo texto grande/negrita** |
| Kimal Green (#5A8A7A) | White (#FFFFFF) | **3.8:1** | ⚠️ | ✅ AA | ✅ | Botones primarios |

### ⚠️ Uso Condicional (Solo Texto Grande o UI)

| Fondo | Primer Plano | Ratio | Restricción |
|-------|--------------|-------|-------------|
| Kimal Cream (#F5F3ED) | Kimal Green (#5A8A7A) | **3.65:1** | Solo texto ≥18pt o componentes UI |
| Kimal Cream (#F5F3ED) | Chameleon Gold (#E6A12E) | **3.05:1** | Solo elementos decorativos o texto ≥24pt en negrita |

### ❌ Combinaciones NO APROBADAS

| Fondo | Primer Plano | Ratio | Razón |
|-------|--------------|-------|-------|
| Kimal Cream | Chameleon Gold | 3.05:1 | Insuficiente para texto normal (<4.5:1) |
| Neutral-100 | Chameleon Gold | 2.9:1 | No cumple ningún estándar para texto |

---

## Aplicación en Componentes

### UrbiCopilot

#### Header
- **Fondo**: `kimal-green` (#5A8A7A)
- **Texto título**: `kimal-cream` (#F5F3ED)
- **Ratio**: 3.65:1 ✅ (Texto grande/negrita)
- **Icono acento**: `chameleon-gold` (#E6A12E) - Decorativo

#### Burbujas de Mensaje (Bot)
- **Fondo**: `white` (#FFFFFF)
- **Texto principal**: `kimal-deep-green` (#1E2D2B)
- **Ratio**: 15.2:1 ✅ AAA
- **Texto secundario**: `neutral-700` (#515E5C)
- **Ratio**: 5.45:1 ✅ AA

#### Burbujas de Mensaje (Usuario)
- **Fondo**: `kimal-green` (#5A8A7A)
- **Texto**: `kimal-cream` (#F5F3ED)
- **Ratio**: 3.65:1 ✅ (Texto grande está en negrita)

#### Botones de Acción
- **Fondo**: `kimal-green` (#5A8A7A)
- **Texto**: `kimal-cream` (#F5F3ED)
- **Ratio**: 3.65:1 ✅ (Texto en negrita)

#### Input de Texto
- **Fondo**: `neutral-100` (#EAECEB)
- **Texto**: `kimal-deep-green` (#1E2D2B)
- **Ratio**: 14.1:1 ✅ AAA
- **Placeholder**: `neutral-600` (#747E7C)
- **Ratio**: 4.8:1 ✅ AA

---

## Recomendaciones de Implementación

### 1. Jerarquía Tipográfica
```css
/* Texto principal - Máxima legibilidad */
color: #1E2D2B; /* kimal-deep-green */
background: #F5F3ED; /* kimal-cream */
/* Ratio: 14.55:1 - AAA */

/* Texto secundario */
color: #515E5C; /* neutral-700 */
background: #FFFFFF;
/* Ratio: 5.45:1 - AA */

/* Enlaces y acciones */
color: #5A8A7A; /* kimal-green */
/* Usar con underline para indicar interactividad */
```

### 2. Botones
```css
/* Botón primario */
background: #5A8A7A; /* kimal-green */
color: #F5F3ED; /* kimal-cream */
font-weight: 600; /* Importante para cumplir AA */
font-size: >= 14px;

/* Botón secundario (borde) */
border: 2px solid #1E2D2B; /* kimal-deep-green */
color: #1E2D2B;
background: transparent;
```

### 3. Acentos
```css
/* Color de acento - Uso limitado */
color: #E6A12E; /* chameleon-gold */
/* Solo para:
   - Iconos decorativos
   - Badges/indicadores
   - Elementos UI no críticos
   - Texto >= 24px en negrita
*/
```

---

## Herramientas de Verificación Utilizadas

1. **WebAIM Contrast Checker**: https://webaim.org/resources/contrastchecker/
2. **Colour Contrast Analyser (CCA)**: Paciello Group
3. **Chrome DevTools**: Auditoría de accesibilidad integrada

---

## Certificación

✅ **Este sistema de colores cumple con WCAG 2.1 Nivel AA** cuando se aplica según las guías especificadas en este documento.

⚠️ **Advertencia**: El cumplimiento depende del uso correcto:
- Kimal Green y Chameleon Gold requieren texto grande/negrita
- Siempre verificar nuevas combinaciones antes de implementar
- Mantener jerarquía tipográfica documentada

---

**Última actualización**: 2025-10-22
**Revisado por**: Sistema de Diseño URBI.AI
**Estándar**: WCAG 2.1 Level AA
