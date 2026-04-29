---
title: Arquitectura de un Agente IA
tags:
  - teoria
  - arquitectura
  - agentes-ia
---

# Arquitectura de un Agente IA

> [!abstract]
> Entender cómo está construido un agente te ayuda a configurarlo mejor, diagnosticar problemas y diseñar flujos más eficientes.

---

## Las 4 capas de un agente de código

```mermaid
graph TD
    subgraph ENTRADA
        A[👤 Prompt del usuario]
        B[📁 Archivos del proyecto]
        C[📋 Instrucciones del sistema]
    end

    subgraph CEREBRO
        D[🧠 LLM - Modelo de lenguaje]
    end

    subgraph HERRAMIENTAS
        E[🖥️ Terminal / Bash]
        F[📝 Leer / Escribir archivos]
        G[🌐 Navegador / APIs]
        H[🔌 MCP Servers]
    end

    subgraph SALIDA
        I[💬 Respuesta al usuario]
        J[⚡ Acciones ejecutadas]
    end

    ENTRADA --> CEREBRO
    CEREBRO --> HERRAMIENTAS
    HERRAMIENTAS --> CEREBRO
    CEREBRO --> SALIDA
```

---

## 1. El Sistema de Instrucciones

El agente recibe instrucciones en tres niveles (de mayor a menor prioridad):

| Nivel | Archivo | Alcance |
|-------|---------|---------|
| **Sistema** | Configuración del proveedor | Global, del modelo |
| **Proyecto** | `CLAUDE.md` / `agents.md` | Todo el proyecto |
| **Conversación** | El prompt del usuario | La sesión activa |

> [!tip] CLAUDE.md / agents.md
> El comando `/init` de [[Open code]] genera este archivo automáticamente. Define el contexto permanente del agente: qué hace el proyecto, qué convenciones usar, qué evitar.

---

## 2. El Modelo de Lenguaje (LLM)

El "cerebro" que decide qué hacer. En [[Open code]] puedes cambiar de modelo en tiempo real con `/models`. Cada modelo tiene perfiles distintos:

| Modelo | Fortaleza | Uso ideal |
|--------|-----------|-----------|
| Claude Sonnet | Equilibrio velocidad/calidad | Trabajo diario |
| Claude Opus | Razonamiento complejo | Arquitectura, debugging difícil |
| GPT-4o | Velocidad, multimodal | Iteraciones rápidas |
| Modelos locales (Ollama) | Privacidad, sin costo | Datos sensibles |

---

## 3. Las Herramientas (Tools)

Son las "manos" del agente. Sin herramientas, el agente solo puede responder con texto.

> [!example] Herramientas estándar de un agente de código
> - **Read** — leer archivos
> - **Write / Edit** — crear o modificar archivos
> - **Bash** — ejecutar comandos en terminal
> - **Glob / Grep** — buscar archivos y patrones de código
> - **WebFetch** — leer URLs
> - **WebSearch** — buscar en internet

Las herramientas adicionales se añaden mediante [[MCP - Model Context Protocol|MCP servers]].

---

## 4. La Memoria y el Contexto

Un agente de código trabaja con distintos tipos de memoria:

```
┌─────────────────────────────────────┐
│         VENTANA DE CONTEXTO         │
│  (lo que el agente tiene "en mente")│
│                                     │
│  • Instrucciones del sistema        │
│  • Historial de la conversación     │
│  • Resultados de herramientas       │
│  • Fragmentos de archivos           │
└─────────────────────────────────────┘
         ↑ límite de tokens ↑

┌─────────────────────────────────────┐
│         MEMORIA PERSISTENTE         │
│  (fuera del contexto, en disco)     │
│                                     │
│  • CLAUDE.md / agents.md            │
│  • Skills (.md en .agents/skills/)  │
│  • Historial exportado (/export)    │
└─────────────────────────────────────┘
```

---

## 5. Sub-agentes y Paralelismo

Para tareas complejas, un agente puede lanzar **sub-agentes**:

- Cada sub-agente tiene su propio contexto limpio
- Pueden ejecutarse en paralelo
- El agente principal recibe sus resultados y los integra

> [!info] ¿Cuándo usar sub-agentes?
> Cuando la tarea tiene partes independientes (ej: revisar 5 archivos distintos al mismo tiempo) o cuando el contexto principal está casi lleno. Los [[Skills]] permiten crear flujos de sub-agentes fácilmente.

---

## Resumen visual

```
USUARIO  →  PROMPT  →  [LLM + Contexto]  →  HERRAMIENTA  →  RESULTADO
                              ↑__________________________|
                                   (bucle de razonamiento)
```

---

## Ver también

- [[Que son los Agentes IA]] — la visión conceptual
- [[MCP - Model Context Protocol]] — herramientas externas
- [[Skills]] — automatización con sub-agentes
