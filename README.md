# PERT Diagram Visualizer

Aplicación React para visualizar diagramas PERT (Program Evaluation and Review Technique) y gestionar dependencias de proyectos de desarrollo de software.

## ✨ Características

- 📊 **Visualización interactiva** de diagramas PERT con React Flow
- 🔴 **Identificación automática de la Ruta Crítica**
- ⏱️ **Cálculos PERT completos** con la fórmula estándar de tres puntos
- 📝 **Editor JSON** integrado para modificar el proyecto en tiempo real
- 🎨 **Interfaz moderna** con tema oscuro cyberpunk
- 📱 **Diseño responsivo**
- 🏷️ **Fases de proyecto** con colores distintivos

## 🚀 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build
```

## ⏱️ Sistema de Estimaciones PERT

### Fórmula PERT

Todas las estimaciones se expresan en **horas de trabajo**. La duración esperada se calcula con:

```
TE = (O + 4×M + P) / 6
```

Donde:
- **O** (Optimistic): Estimación optimista - mejor caso
- **M** (Most Likely): Estimación más probable
- **P** (Pessimistic): Estimación pesimista - peor caso

### Conversión de Tiempo de Trabajo

| Unidad | Equivalencia |
|--------|--------------|
| 1 hora | 1h |
| 1 día laboral | 8 horas |
| 1 semana laboral | 5 días = 40 horas |

**Nota:** NO se asumen días calendario. Todo se calcula en tiempo de trabajo (jornadas de 8 horas).

### Análisis de Incertidumbre

El sistema también calcula:
- **Varianza (σ²)**: `((P - O) / 6)²`
- **Desviación Estándar (σ)**: `(P - O) / 6`
- **Rango probable**: Duración ± 1σ

## 📋 Estructura del JSON

```json
{
  "tasks": [
    {
      "id": "T1",
      "name": "Nombre de la Tarea",
      "phase": "Planning",
      "description": "Descripción detallada",
      "dependsOn": [],
      "optimistic": 16,
      "mostLikely": 24,
      "pessimistic": 40
    }
  ]
}
```

### Campos del objeto Task

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `id` | string | ✅ | Identificador único de la tarea |
| `name` | string | ✅ | Nombre descriptivo de la tarea |
| `phase` | string | ❌ | Fase del proyecto |
| `description` | string | ❌ | Descripción detallada |
| `dependsOn` | string[] | ❌ | Array de IDs de tareas predecesoras |
| `optimistic` | number | ❌ | Estimación optimista en horas |
| `mostLikely` | number | ❌ | Estimación más probable en horas |
| `pessimistic` | number | ❌ | Estimación pesimista en horas |

### Ejemplo de Estimación

Para una tarea que típicamente toma 3 días:

```json
{
  "id": "T1",
  "name": "Diseño de API",
  "optimistic": 16,      // 2 días (mejor caso)
  "mostLikely": 24,      // 3 días (caso esperado)
  "pessimistic": 40      // 5 días (peor caso)
}
```

**Cálculo:**
```
TE = (16 + 4×24 + 40) / 6 = 152 / 6 = 25.33 horas ≈ 3.17 días laborales
```

## 🎯 Conceptos PERT

El diagrama PERT calcula automáticamente:

- **ES (Early Start)**: El momento más temprano en que puede iniciar una tarea
- **EF (Early Finish)**: El momento más temprano en que puede terminar una tarea
- **LS (Late Start)**: El momento más tardío en que puede iniciar sin retrasar el proyecto
- **LF (Late Finish)**: El momento más tardío en que puede terminar sin retrasar el proyecto
- **Slack**: Tiempo de holgura disponible (LS - ES)
- **Ruta Crítica**: Secuencia de tareas con holgura cero que determina la duración mínima del proyecto

## 🎨 Fases del Proyecto

| Fase | Color |
|------|-------|
| Project Management | 🟣 Índigo |
| Discovery | 🟪 Violeta |
| Design | 💜 Púrpura |
| Architecture & Infrastructure | 💗 Rosa |
| Backend Development | 🔵 Cyan |
| Mobile Development | 🩵 Cyan claro |
| Admin Web Development | 🩶 Teal |
| Notifications & Integration | 🟡 Ámbar |
| QA & Testing | 🟠 Naranja |
| Deployment & Handover | 🟢 Esmeralda |
| Post-MVP | ⚪ Slate |

## 🛠️ Tecnologías

- **React 18** - Framework UI
- **React Flow** - Visualización de grafos
- **Dagre** - Algoritmo de layout automático
- **Vite** - Build tool

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── TaskNode.jsx      # Nodo personalizado del diagrama
│   ├── Sidebar.jsx       # Panel lateral con lista de tareas
│   ├── InfoPanel.jsx     # Panel de información PERT
│   ├── Legend.jsx        # Leyenda de colores y fórmulas
│   └── JsonEditorModal.jsx # Editor de JSON
├── utils/
│   └── pertCalculations.js # Algoritmos PERT y conversiones
├── data/
│   └── sampleData.js     # Datos de ejemplo
├── styles/
│   └── index.css         # Estilos globales
├── App.jsx               # Componente principal
└── main.jsx              # Entry point
```

## 📄 Licencia

MIT
