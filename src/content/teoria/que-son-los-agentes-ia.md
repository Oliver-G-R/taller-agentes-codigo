---
title: ¿Qué son los Agentes IA?
tags:
  - teoria
  - agentes-ia
  - fundamentos
aliases:
  - Introducción a Agentes
---

# ¿Qué son los Agentes IA?

> [!abstract] En una frase
> Un agente de IA es un sistema que **percibe un objetivo**, **planifica pasos** para lograrlo y **actúa en el entorno** (archivos, terminal, navegador) de forma autónoma o semi-autónoma.

---

## La diferencia con un chatbot

| | Chatbot clásico | Agente IA |
|---|---|---|
| **Recibe** | Un mensaje | Un objetivo |
| **Responde** | Texto | Acciones + texto |
| **Memoria** | Por sesión | Contexto persistente (archivos, historial) |
| **Herramientas** | Ninguna | Terminal, archivos, APIs, navegador |
| **Autonomía** | Cero | Alta (según configuración) |

---

## El bucle de un agente

Un agente no responde una vez — **itera** hasta completar el objetivo:

```mermaid
graph LR
    A[🎯 Objetivo] --> B[🧠 Razonar]
    B --> C[🔧 Usar herramienta]
    C --> D[👁️ Observar resultado]
    D --> B
    D -->|Objetivo cumplido| E[✅ Fin]
```

Cada vuelta del bucle se llama un **paso de razonamiento** o *reasoning step*.

---

## Tipos de herramientas que usa un agente

> [!example] Herramientas típicas de un agente de código
> - **Bash / Terminal** — ejecutar comandos, instalar paquetes, correr tests
> - **Leer/escribir archivos** — modificar código, crear configs
> - **Navegador** — inspeccionar frontends, leer documentación
> - **APIs externas** — GitHub, bases de datos, servicios cloud
> - **MCP servers** — cualquier herramienta personalizada (ver [[MCP - Model Context Protocol]])

---

## El contexto: la memoria de trabajo del agente

El **contexto** (o ventana de contexto) es lo que el agente "tiene en mente" en un momento dado:

- El **objetivo** del usuario
- El **historial** de la conversación
- Los **resultados** de herramientas usadas
- El **contenido** de archivos relevantes
- Las **instrucciones** del sistema (CLAUDE.md, agents.md)

> [!warning] Límite de tokens
> El contexto tiene un límite. Cuando se llena, el agente puede perder información de pasos anteriores. Por eso existen técnicas como [[Skills]] y sub-agentes para mantener contextos limpios.

---

## Agentes de código: el caso específico de este taller

Los **agentes de código** combinan un LLM con acceso directo al entorno de desarrollo:

- Leen tu proyecto completo (`/init` en [[Open code]])
- Pueden crear, modificar y borrar archivos
- Ejecutan tests y observan si fallan
- Instalan dependencias
- Navegan documentación actualizada

> [!tip] ¿Por qué son útiles?
> Eliminan la fricción de copiar/pegar entre el chat y el editor. El agente vive dentro de tu proyecto y actúa directamente sobre él.

---

## Lecturas siguientes

- [[Arquitectura de un Agente]] — cómo están construidos por dentro
- [[Open code]] — el agente que usaremos en este taller
- [[MCP - Model Context Protocol]] — cómo se conectan con herramientas externas
