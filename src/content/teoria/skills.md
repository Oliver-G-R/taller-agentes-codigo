---
title: Agent Skills — Especificación Técnica
tags:
  - teoria
  - skills
  - automatizacion
  - sub-agentes
aliases:
  - Skills
  - Agent Skills
---

## 1. ¿Qué son los Agent Skills?

Los **Skills** son un estándar emergente para guiar el comportamiento de las IA dentro de herramientas de desarrollo (IDE, terminales, etc.).

- **Concepto base:** Son esencialmente archivos **Markdown** que contienen reglas e instrucciones específicas.
- **Carga contextual:** La IA no carga todas las reglas siempre; solo activa el skill cuando detecta que la solicitud del usuario coincide con la descripción del mismo, ahorrando así tokens y contexto.

---

## 2. Estructura y Especificación de un Skill

Aunque el único archivo obligatorio es `skill.md`, la especificación permite una estructura más robusta para automatizar flujos complejos.

### Arquitectura de carpetas (Opcional pero recomendada):

- **`skill.md` (Requerido):** El "cerebro". Contiene el nombre, la descripción y las instrucciones principales.
- **`scripts/`:** Programas (Python, JS, Bash) que el agente puede ejecutar. Sirven para procesar datos fuera del contexto del chat para ahorrar tokens.
- **`reference/`:** Ejemplos de formato (PDF, HTML, estructuras de código) para que la IA los use como plantilla.
- **`assets/`:** Archivos de salida o plantillas (JSON, Mermaid, etc.) que la IA debe rellenar.
- **`evals/`:** Pruebas unitarias para el skill (prompts de ejemplo vs. respuestas esperadas).

---

## 3. Implementación por Herramienta

Diferentes editores buscan archivos en rutas distintas, aunque el contenido del archivo `skill.md` sea el mismo.

| **Herramienta**            | **Ruta de carpeta sugerida**          | **Activador en Chat**                |
| -------------------------- | ------------------------------------- | ------------------------------------ |
| **Genérico (Recomendado)** | `.agents/skills/[nombre-skill]/`      | Automático por descripción           |
| **VS Code (Copilot)**      | `.github/skills/` o `.agents/skills/` | Automático                           |
| **Cursor**                 | `.cursor/skills/` o `.agents/skills/` | Automático / Mención                 |
| **Claude Code**            | `.claude/skills/`                     | Comando `/skills` o `/[nombre]`      |
| **Codex**                  | `.agents/skills/`                     | Símbolo `$` (ej: `$frontend-design`) |

### Formato del archivo `skill.md`

Debe incluir un encabezado YAML (front matter):

Markdown

```
---
name: nombre_del_skill
description: descripción detallada para que la IA sepa cuándo activarlo
---
# Instrucciones
Aquí van los pasos, reglas y ejemplos de comportamiento.
```

---

## 4. Ejemplos Prácticos de Uso

1. **Skill de Saludo:** Define que cada vez que el usuario diga "Hola", la IA responda con una frase motivacional de un autor específico.
2. **Skill de Construcción (`Build`):** Instruye a la IA a ejecutar `npm build` y `npm test`. Si fallan, la IA debe analizar el error, corregir el código y reintentar automáticamente.
3. **Frontend Design:** Provee guías de estilo para que cualquier componente generado siga estándares de alta calidad (layout, espaciado, accesibilidad).

---

## 5. Gestión de Skills con `skills.sh`

Para evitar duplicar carpetas en cada herramienta, se recomienda el uso del proyecto **`skills.sh`** (requiere Node.js).

- **Comando:** `npx skills.sh install [nombre-del-skill]`
- **Symlinks:** La herramienta crea enlaces simbólicos. Si editas el skill en la carpeta original, los cambios se reflejan automáticamente en todas las carpetas compatibles (`.ens`, `.cloud`, `.cursor`, etc.).
- **Comunidad:** Permite instalar skills creados por terceros (ej. Anthropic).

> [!CAUTION]
>
> **Seguridad:** Al instalar skills de terceros, revisa el código. Pueden contener **Prompt Injection** o scripts maliciosos que accedan a información sensible de tu sistema.

---

## 6. Diferencia con MCP (Model Context Protocol)

- **Skills:** Son principalmente **instrucciones** de cómo trabajar.
- **MCP:** Son **herramientas o conectores** que permiten a la IA acceder a datos externos (bases de datos, Google Drive, etc.).
- _Nota:_ Un Skill puede llamar a un MCP para ejecutar acciones, pero no son lo mismo.
