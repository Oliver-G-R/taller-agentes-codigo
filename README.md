# Taller de Agentes IA de Código

Este repositorio es el sitio web del **Taller de Agentes IA de Código**, un taller práctico donde se exploró cómo usar herramientas agenticas de inteligencia artificial — específicamente **OpenCode** y **Claude Code** — para escribir, revisar y mantener código de forma autónoma.

La idea central del taller: los agentes de código no son solo un chatbot mejorado. Son sistemas que perciben un objetivo, planifican pasos y actúan directamente sobre el entorno de desarrollo — leen archivos, ejecutan comandos, instalan dependencias y verifican que el resultado funcione, todo sin que el desarrollador haga de intermediario.

---

## Contenido del taller

El taller está organizado en **3 módulos** con un total de **~2.5 horas** de contenido hands-on:

### Módulo 01 — Fundamentos
- Qué son los agentes IA y en qué se diferencian de un chatbot clásico
- El bucle de razonamiento: Objetivo → Razonar → Herramienta → Observar
- Arquitectura interna: LLM, herramientas, contexto y memoria
- Introducción a OpenCode y Claude Code como agentes de código

### Módulo 02 — Herramientas
- **Slash Commands** — atajos para tareas repetitivas que el desarrollador controla manualmente
- **Agent Skills** — flujos complejos y multi-paso que el agente puede activar de forma autónoma
- **MCP (Model Context Protocol)** — el estándar abierto para conectar agentes con herramientas externas (bases de datos, GitHub, navegadores, APIs, etc.)

### Módulo 03 — Prácticas
Cuatro ejercicios progresivos para llevar la teoría a proyectos reales:

1. **Tu Primer Proyecto con un Agente** — usar OpenCode en un proyecto desde cero, trazar el bucle del agente en tiempo real
2. **El Contexto que Guía al Agente** — entender cómo el `CLAUDE.md` cambia el comportamiento del agente comparando tres configuraciones
3. **Commands y Skills en Acción** — crear un slash command y un agent skill para la misma tarea, y aprender cuándo usar cada uno
4. **MCP: El Enchufe Universal** — conectar Context7 y Filesystem MCP para darle al agente acceso a datos externos

---

## Sobre el sitio

El sitio del taller está construido con **Astro** y sirve como material de referencia durante y después del taller. Incluye:

- Lecciones de teoría en Markdown con diagramas Mermaid
- Callouts estilo Obsidian (`[!tip]`, `[!warning]`, `[!example]`, etc.)
- Wiki links entre lecciones y prácticas (`[[Nombre de la lección]]`)
- Resaltado de código con tema One Dark Pro

### Stack

| Tecnología | Uso |
|------------|-----|
| [Astro](https://astro.build) v6 | Framework del sitio estático |
| [Tailwind CSS](https://tailwindcss.com) v4 | Estilos |
| [Mermaid](https://mermaid.js.org) | Diagramas en las lecciones |
| MDX | Contenido en Markdown extendido |

---

## Correr el sitio localmente

Requiere Node.js 22+.

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

El sitio queda disponible en `http://localhost:4321`.

---

## Estructura del proyecto

```
src/
├── content/
│   ├── teoria/          # Lecciones de teoría (Módulos 01 y 02)
│   └── practicas/       # Ejercicios prácticos (Módulo 03)
├── layouts/
│   ├── Base.astro       # Layout base con nav y estilos globales
│   └── Leccion.astro    # Layout para lecciones y prácticas
├── lib/
│   ├── remark-wiki-links.ts   # Resuelve [[wiki links]] a URLs reales
│   ├── rehype-callouts.ts     # Convierte [!tip] en callouts visuales
│   └── rehype-remove-first-h1.ts
├── pages/
│   ├── index.astro            # Página principal con módulos y temario
│   ├── teoria/[slug].astro
│   └── practicas/[slug].astro
└── styles/
    └── global.css
```

---

## Herramientas del taller

- [OpenCode](https://opencode.ai) — agente de código open source, multi-modelo
- [Claude Code](https://claude.ai/code) — agente de Anthropic, integrado con Claude
- [MCP Servers](https://modelcontextprotocol.io/servers) — directorio de servidores MCP disponibles
