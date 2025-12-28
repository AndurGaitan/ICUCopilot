
# Arquitectura - ICU Workflow Assistant

Documentación técnica detallada de la arquitectura, patrones de diseño, y decisiones técnicas del proyecto.

## 📋 Tabla de Contenidos

1. [Visión General](#visión-general)
2. [Arquitectura de Frontend](#arquitectura-de-frontend)
3. [Arquitectura de Dominio](#arquitectura-de-dominio)
4. [Gestión de Estado](#gestión-de-estado)
5. [Sistema de Temas](#sistema-de-temas)
6. [Configuración Data-Driven](#configuración-data-driven)
7. [Cómo Extender la App](#cómo-extender-la-app)

---

## 🎯 Visión General

### Problema que Resuelve

Los profesionales de cuidados intensivos necesitan acceso rápido y confiable a:
- Scores clínicos validados (SOFA, APACHE II, etc.)
- Calculadoras médicas (PaFi, ROX, etc.)
- Referencias bibliográficas de cada score
- Herramientas de apoyo a la decisión clínica

**ICU Workflow Assistant** centraliza estas herramientas en una interfaz moderna, accesible, y optimizada para el entorno UCI.

### Principios de Diseño

1. **Funciones Puras:** Toda la lógica de cálculo de scores está en funciones puras sin efectos secundarios
2. **Configuración Declarativa:** Scores, sistemas, y navegación se definen en archivos de configuración
3. **Componentes Reutilizables:** UI construida con componentes atómicos de shadcn/ui
4. **TypeScript Estricto:** Tipos fuertes para prevenir errores en cálculos clínicos
5. **Sin Backend:** Toda la lógica se ejecuta en el navegador (privacidad y simplicidad)

---

## 🏗️ Arquitectura de Frontend

### Stack Tecnológico

```
React 18 (Functional Components + Hooks)
  ↓
TypeScript (Strict Mode)
  ↓
React Router (HashRouter para compatibilidad)
  ↓
Tailwind CSS (Utility-First Styling)
  ↓
shadcn/ui (Componentes Base)
```

### Estructura de Rutas

La aplicación usa **HashRouter** para compatibilidad con despliegues estáticos:

```
/                          → Home (grid de todos los scores)
/scores                    → ScoresList (lista completa)
/scores/:scoreId           → Página individual de cada score
/tools                     → ToolsList (herramientas de cálculo)
/tools/:toolId             → Herramienta individual
/chat                      → ICU AI Assistant
/settings                  → Configuración de la app
/system/:systemId          → Vista por sistema orgánico
```

### Layout y Navegación

#### Componente `Layout.tsx`

Estructura principal de la aplicación:

```tsx
<Layout>
  <TopBar>                    // Fixed top, con logo y ThemeToggle
  <SideNav>                   // Fixed left, visible en desktop (md:)
  <main>                      // Contenido principal
    {children}                // Páginas renderizadas por Router
  </main>
  <BottomNav>                 // Fixed bottom, visible en mobile (md:hidden)
</Layout>
```

**Responsabilidades:**
- **TopBar:** Branding, navegación a Home, toggle de tema
- **SideNav:** Navegación principal (desktop) + acceso a sistemas orgánicos
- **BottomNav:** Navegación principal (mobile) con 5 tabs
- **main:** Contenedor del contenido con max-width y padding responsivo

#### Navegación Adaptativa

```
Desktop (≥768px):
  ┌─────────────────────────────┐
  │ TopBar (Logo + Theme)       │
  ├──────┬──────────────────────┤
  │      │                      │
  │ Side │   Main Content       │
  │ Nav  │                      │
  │      │                      │
  └──────┴──────────────────────┘

Mobile (<768px):
  ┌─────────────────────────────┐
  │ TopBar (Logo + Theme)       │
  ├─────────────────────────────┤
  │                             │
  │   Main Content              │
  │   (full width)              │
  │                             │
  ├─────────────────────────────┤
  │ BottomNav (5 tabs)          │
  └─────────────────────────────┘
```

---

## 🧮 Arquitectura de Dominio

### Modelo de Scores

Cada score clínico sigue un patrón consistente:

#### 1. Definición de Tipos (`lib/types.ts`)

```typescript
export interface SofaInputs {
  pafi: number
  platelets: number
  bilirubin: number
  map: number
  vasopressors: string
  gcs: number
  creatinine: number
  urineOutput?: number
}
```

**Convenciones:**
- Nombres descriptivos en inglés (estándar médico internacional)
- Tipos primitivos (number, string, boolean)
- Campos opcionales con `?` cuando aplique
- Comentarios inline para aclarar unidades

#### 2. Lógica de Cálculo (`lib/scores/`)

```typescript
// lib/scores/sofa.ts
export function calculateSofa(inputs: SofaInputs) {
  let score = 0
  const breakdown = {
    respiratory: 0,
    coagulation: 0,
    liver: 0,
    cardiovascular: 0,
    cns: 0,
    renal: 0,
  }
  
  // Lógica de scoring...
  
  return {
    total: score,
    breakdown
  }
}
```

**Principios:**
- **Funciones puras:** No efectos secundarios, mismos inputs → mismos outputs
- **Validación:** Rangos clínicos validados
- **Comentarios:** Referencias bibliográficas en formato Vancouver
- **TODO:** Marcar validaciones pendientes con `// TODO: validar con intensivista`

#### 3. Componente UI (`pages/scores/`)

Estructura estándar de un score:

```tsx
export function SofaScore() {
  // 1. Estado local
  const [inputs, setInputs] = useState<SofaInputs>({...})
  
  // 2. Cálculo reactivo
  const result = calculateSofa(inputs)
  
  // 3. Helpers
  const updateInput = (key, value) => {...}
  
  // 4. Render
  return (
    <div className="space-y-6">
      {/* Header con título, badges, FavoriteButton */}
      
      <div className="grid md:grid-cols-12">
        {/* Columna izquierda: Formulario */}
        <div className="md:col-span-8">
          <Card>
            {/* Inputs del score */}
          </Card>
          
          {/* Panel "Acerca del score" */}
          <div className="space-y-2">
            <h3>Acerca del {scoreName}</h3>
            {/* Descripción + Referencia bibliográfica */}
          </div>
        </div>
        
        {/* Columna derecha: Resultado (sticky) */}
        <div className="md:col-span-4">
          <div className="sticky top-24">
            <Card>
              {/* Resultado destacado */}
              <span className="text-6xl font-bold text-primary">
                {result.total}
              </span>
              {/* Interpretación clínica */}
            </Card>
            
            {/* Desglose (si aplica) */}
            <Card>
              {/* Breakdown por componentes */}
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
```

**Patrones UI:**
- Layout de 2 columnas (8/4) en desktop, stack en mobile
- Resultado sticky en columna derecha
- Formulario con validación inline
- Panel colapsable con información del score
- Badges para categorización (sistema, tipo)

---

## 🔄 Gestión de Estado

### Estado Local (useState)

Usado para:
- Inputs de formularios de scores
- Estados de UI (tabs activos, modales, etc.)

```typescript
const [inputs, setInputs] = useState<SofaInputs>({
  pafi: 400,
  platelets: 200,
  // ...valores por defecto
})
```

### Estado Persistido (localStorage)

Manejado por `useUserPreferences` hook:

```typescript
const { favorites, recent, toggleFavorite, addRecent } = useUserPreferences()
```

**Datos persistidos:**
- `icu_favorites`: Array de IDs de scores favoritos
- `icu_recent`: Array de IDs de scores recientes (máx 5)
- `theme`: Preferencia de tema ('light' | 'dark')

**Flujo:**
1. Hook lee de localStorage en mount
2. Actualiza estado local de React
3. Cambios se sincronizan a localStorage inmediatamente

### Estado de Tema

Manejado por `ThemeToggle` component:

```typescript
// Inicialización
useEffect(() => {
  const isDark = localStorage.theme === 'dark' || 
    (!('theme' in localStorage) && 
     window.matchMedia('(prefers-color-scheme: dark)').matches)
  
  if (isDark) {
    document.documentElement.classList.add('dark')
  }
}, [])
```

**Prioridad:**
1. Preferencia guardada en localStorage
2. Preferencia del sistema (prefers-color-scheme)
3. Default: dark mode (optimizado para UCI)

---

## 🎨 Sistema de Temas

### Configuración de Tailwind

```javascript
// tailwind.config.js
module.exports = {
  darkMode: 'class',  // Usa clase 'dark' en <html>
  theme: {
    extend: {
      colors: {
        // CSS Variables para theming
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: "hsl(var(--primary))",
        // ...
      }
    }
  }
}
```

### Variables CSS

Definidas en `index.css`:

```css
@layer base {
  :root {
    --background: 210 40% 98%;
    --foreground: 222.2 84% 4.9%;
    --primary: 199 89% 48%;
    /* ...más variables */
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --primary: 199 89% 48%;
    /* ...valores para dark mode */
  }
}
```

**Ventajas:**
- Cambio de tema instantáneo (solo toggle clase CSS)
- Consistencia en toda la app
- Fácil personalización de paleta

### Uso en Componentes

```tsx
// Automático con clases de Tailwind
<div className="bg-background text-foreground">

// Con variantes dark:
<div className="bg-white dark:bg-slate-900">

// Con CSS variables personalizadas
<div className="bg-primary text-primary-foreground">
```

---

## ⚙️ Configuración Data-Driven

### Filosofía

En lugar de hardcodear información en componentes, la app usa **archivos de configuración** que actúan como "base de datos" estática.

### Archivo: `lib/config/scores.ts`

```typescript
export const scores = [
  {
    id: 'sofa',                    // Identificador único
    name: 'SOFA',                  // Nombre para mostrar
    systemId: 'global',            // Sistema al que pertenece
    route: '/scores/sofa',         // Ruta de la página
    type: 'score',                 // Tipo de herramienta
    shortDescription: 'Falla orgánica secuencial'
  },
  // ...más scores
]
```

**Usado por:**
- `Home.tsx` - Grid de scores
- `ScoresList.tsx` - Lista completa
- `SystemView.tsx` - Filtrado por sistema
- `SearchBar.tsx` - Búsqueda

### Archivo: `lib/config/systems.ts`

```typescript
export const systems = [
  {
    id: 'respiratory',
    name: 'Respiratorio',
    icon: '🫁',
    description: 'Función pulmonar',
    scores: ['lis', 'rox', 'hacor']  // IDs de scores relacionados
  },
  // ...más sistemas
]
```

**Usado por:**
- `SystemView.tsx` - Vista por sistema
- `SideNav.tsx` - Navegación por sistemas

### Archivo: `lib/config/navigation.ts`

```typescript
export const bottomNavItems = [
  { id: 'home', name: 'Inicio', icon: 'home', route: '/' },
  { id: 'scores', name: 'Scores', icon: 'calculator', route: '/scores' },
  { id: 'chat', name: 'Chat', icon: 'message-circle', route: '/chat' },
  { id: 'tools', name: 'Tools', icon: 'wrench', route: '/tools' },
  { id: 'settings', name: 'Config', icon: 'settings', route: '/settings' },
]
```

**Usado por:**
- `BottomNav.tsx` - Navegación mobile
- `SideNav.tsx` - Navegación desktop

---

## 🔧 Cómo Extender la App

### Agregar un Nuevo Score

#### Paso 1: Definir Tipos

En `lib/types.ts`:

```typescript
export interface NewScoreInputs {
  param1: number
  param2: string
  param3?: boolean  // Opcional
}
```

#### Paso 2: Implementar Lógica de Cálculo

Crear `lib/scores/newScore.ts`:

```typescript
import { NewScoreInputs } from '../types'

// Reference: Autor A, et al. Journal. Year;Vol(Issue):Pages.

export function calculateNewScore(inputs: NewScoreInputs) {
  // Validaciones
  if (inputs.param1 < 0) {
    throw new Error('param1 debe ser positivo')
  }
  
  // Lógica de cálculo
  let score = 0
  
  if (inputs.param1 > 100) score += 2
  else if (inputs.param1 > 50) score += 1
  
  // TODO: validar rangos con intensivista
  
  return {
    totalScore: score,
    interpretation: getInterpretation(score)
  }
}

function getInterpretation(score: number): string {
  if (score >= 5) return "Alto riesgo"
  if (score >= 3) return "Riesgo moderado"
  return "Bajo riesgo"
}
```

#### Paso 3: Crear Componente UI

Crear `pages/scores/NewScore.tsx`:

```typescript
import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { Label } from '../../components/ui/Label'
import { Input } from '../../components/ui/Input'
import { Badge } from '../../components/ui/Badge'
import { FavoriteButton } from '../../components/FavoriteButton'
import { calculateNewScore } from '../../lib/scores/newScore'
import { NewScoreInputs } from '../../lib/types'

export function NewScore() {
  const [inputs, setInputs] = useState<NewScoreInputs>({
    param1: 0,
    param2: 'default',
    param3: false
  })

  const result = calculateNewScore(inputs)

  const updateInput = (key: keyof NewScoreInputs, value: any) => {
    setInputs(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto pb-20">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">New Score</h1>
          <p className="text-muted-foreground mt-1">Descripción del score</p>
          <div className="flex gap-2 mt-2">
            <Badge variant="secondary">Sistema</Badge>
          </div>
        </div>
        <FavoriteButton toolId="new-score" />
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        {/* Formulario */}
        <div className="md:col-span-8 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Parámetros</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Parámetro 1</Label>
                <Input 
                  type="number" 
                  value={inputs.param1} 
                  onChange={(e) => updateInput('param1', Number(e.target.value))}
                />
              </div>
              {/* Más inputs... */}
            </CardContent>
          </Card>

          {/* Panel "Acerca del score" */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">
              Acerca del New Score
            </h3>
            <div className="text-sm text-muted-foreground/80 bg-muted/30 p-4 rounded-lg border">
              <p className="mb-2">Descripción del score y su uso clínico.</p>
              <div className="mt-4 pt-4 border-t border-border/50">
                <p className="text-xs font-semibold">Referencia:</p>
                <p className="text-xs italic">
                  Autor A, Autor B, et al. Título del artículo. 
                  Journal Name. Year;Vol(Issue):Pages.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Resultado */}
        <div className="md:col-span-4">
          <div className="sticky top-24 space-y-4">
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                  Resultado
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-bold text-primary">
                    {result.totalScore}
                  </span>
                </div>
                <p className="mt-4 text-sm font-medium text-foreground">
                  {result.interpretation}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
```

#### Paso 4: Registrar en Configuración

En `lib/config/scores.ts`:

```typescript
export const scores = [
  // ...scores existentes
  {
    id: 'new-score',
    name: 'New Score',
    systemId: 'respiratory',  // o el sistema correspondiente
    route: '/scores/new-score',
    type: 'score',
    shortDescription: 'Descripción breve'
  },
]
```

#### Paso 5: Agregar Ruta

En `App.tsx`:

```typescript
import { NewScore } from './pages/scores/NewScore'

// En <Routes>:
<Route path="/scores/new-score" element={<NewScore />} />
```

#### Paso 6: Actualizar Sistema (opcional)

Si el score pertenece a un sistema, actualizar `lib/config/systems.ts`:

```typescript
{
  id: 'respiratory',
  name: 'Respiratorio',
  icon: '🫁',
  description: 'Función pulmonar',
  scores: ['lis', 'rox', 'hacor', 'new-score']  // Agregar ID
},
```

---

## 📊 ICU AI Assistant (Chat)

### Arquitectura del Módulo de Chat

El módulo de chat está diseñado para futuras integraciones con IA, pero actualmente funciona como mockup.

#### Estructura de Componentes

```
pages/Chat.tsx
  ├── Header (título + warning banner)
  ├── Card (contenedor principal)
  │   ├── ScrollArea (mensajes)
  │   │   └── Message[] (burbujas de chat)
  │   └── ChatInput (textarea + botón enviar)
```

#### Estado del Chat

```typescript
interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const [messages, setMessages] = useState<Message[]>([...])
```

#### Flujo de Mensajes

```
Usuario escribe mensaje
  ↓
handleSend()
  ↓
Agregar mensaje del usuario al estado
  ↓
setTimeout (simular respuesta)
  ↓
Agregar mensaje del asistente (mockup)
  ↓
Auto-scroll al último mensaje
```

### Integración Futura con IA

**Puntos de extensión:**

1. **Reemplazar respuesta mockup:**
```typescript
// Actual (mockup):
setTimeout(() => {
  const response = "Respuesta fija del asistente..."
  setMessages(prev => [...prev, assistantMessage])
}, 1000)

// Futuro (con API):
const response = await fetch('/api/chat', {
  method: 'POST',
  body: JSON.stringify({ message: userMessage })
})
const data = await response.json()
setMessages(prev => [...prev, data.assistantMessage])
```

2. **Contexto clínico:**
- Pasar historial de mensajes
- Incluir scores calculados recientemente
- Contexto del paciente (si se implementa)

3. **Streaming de respuestas:**
- Implementar SSE (Server-Sent Events)
- Mostrar respuesta palabra por palabra
- Indicador de "escribiendo..."

---

## 🔐 Seguridad y Privacidad

### Principios

1. **Sin Backend:** Toda la lógica se ejecuta en el navegador
2. **Sin Datos de Pacientes:** No se almacenan datos clínicos reales
3. **localStorage Limitado:** Solo preferencias de usuario (favoritos, tema)
4. **Sin Autenticación:** No hay login ni gestión de usuarios

### Consideraciones para Producción

Si se despliega en entorno hospitalario:

1. **HTTPS Obligatorio:** Proteger datos en tránsito
2. **CSP Headers:** Content Security Policy para prevenir XSS
3. **Auditoría:** Logs de acceso y uso
4. **Disclaimer Legal:** Visible en todas las páginas

---

## 🧪 Testing (Futuro)

### Estrategia de Testing Recomendada

#### 1. Tests Unitarios (Lógica de Scores)

```typescript
// lib/scores/__tests__/sofa.test.ts
import { calculateSofa } from '../sofa'

describe('calculateSofa', () => {
  it('should calculate correct SOFA score', () => {
    const inputs = {
      pafi: 350,
      platelets: 120,
      bilirubin: 1.5,
      map: 75,
      vasopressors: 'none',
      gcs: 14,
      creatinine: 1.0
    }
    
    const result = calculateSofa(inputs)
    
    expect(result.total).toBe(2)  // 1 (resp) + 1 (coag)
    expect(result.breakdown.respiratory).toBe(1)
    expect(result.breakdown.coagulation).toBe(1)
  })
})
```

#### 2. Tests de Integración (Componentes)

```typescript
// pages/scores/__tests__/SofaScore.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { SofaScore } from '../SofaScore'

describe('SofaScore', () => {
  it('should update score when inputs change', () => {
    render(<SofaScore />)
    
    const pafiInput = screen.getByLabelText(/PaO2\/FiO2/i)
    fireEvent.change(pafiInput, { target: { value: '150' } })
    
    expect(screen.getByText(/3/)).toBeInTheDocument()  // Score esperado
  })
})
```

#### 3. Tests E2E (Cypress)

```typescript
// cypress/e2e/sofa-score.cy.ts
describe('SOFA Score Flow', () => {
  it('should calculate and save to favorites', () => {
    cy.visit('/#/scores/sofa')
    
    cy.get('[data-testid="pafi-input"]').type('200')
    cy.get('[data-testid="platelets-input"]').type('80')
    
    cy.get('[data-testid="score-result"]').should('contain', '4')
    
    cy.get('[data-testid="favorite-button"]').click()
    cy.visit('/#/')
    cy.get('[data-testid="favorites"]').should('contain', 'SOFA')
  })
})
```

---

## 📈 Métricas y Monitoreo (Futuro)

### Eventos a Trackear

1. **Uso de Scores:**
   - Score calculado (ID, timestamp)
   - Tiempo en página
   - Valores atípicos (outliers)

2. **Navegación:**
   - Páginas más visitadas
   - Flujo de navegación típico
   - Tasa de rebote

3. **Favoritos:**
   - Scores más marcados como favoritos
   - Patrones de uso por especialidad

### Implementación Sugerida

```typescript
// lib/analytics/tracker.ts
export function trackScoreCalculation(scoreId: string, inputs: any) {
  if (window.gtag) {
    window.gtag('event', 'score_calculated', {
      score_id: scoreId,
      // NO enviar datos clínicos reales
    })
  }
}
```

---

## 🚀 Roadmap Técnico

### Corto Plazo (1-3 meses)

- [ ] Tests unitarios para todos los scores
- [ ] Validación de inputs con Zod
- [ ] Modo offline (PWA)
- [ ] Exportar resultados a PDF

### Medio Plazo (3-6 meses)

- [ ] Integración con API de IA (OpenAI, Claude)
- [ ] Sistema de plugins para scores personalizados
- [ ] Multi-idioma (i18n)
- [ ] Gráficos de tendencias (si se guardan datos)

### Largo Plazo (6-12 meses)

- [ ] Integración con sistemas hospitalarios (HL7/FHIR)
- [ ] Modo colaborativo (equipo médico)
- [ ] Recomendaciones basadas en guías clínicas
- [ ] Machine Learning para predicción de outcomes

---

## 📚 Referencias y Recursos

### Bibliografía Técnica

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)

### Bibliografía Clínica

Todas las referencias bibliográficas de scores están documentadas en los archivos de cálculo (`lib/scores/*.ts`) en formato Vancouver.

---

## 🤝 Contribuir

### Guías de Estilo

1. **TypeScript:**
   - Evitar `any`, usar tipos específicos
   - Interfaces para objetos, types para uniones
   - Exportar tipos junto con funciones

2. **React:**
   - Componentes funcionales con hooks
   - Props tipadas con interfaces
   - Nombres descriptivos (PascalCase)

3. **CSS:**
   - Tailwind utility-first
   - Evitar CSS custom salvo casos específicos
   - Usar variantes `dark:` para tema oscuro

4. **Commits:**
   - Mensajes descriptivos en español
   - Formato: `tipo: descripción breve`
   - Tipos: feat, fix, docs, refactor, test

### Proceso de Review

1. Crear branch desde `main`
2. Implementar cambios con tests
3. Actualizar documentación si aplica
4. Pull request con descripción detallada
5. Review por al menos 1 desarrollador + 1 clínico

---

**Última actualización:** 2024  
**Mantenedores:** [Especificar equipo]
