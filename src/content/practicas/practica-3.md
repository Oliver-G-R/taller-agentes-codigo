---
title: "Práctica 3: Commands y Skills en Acción"
tags:
  - practica
  - commands
  - skills
  - automatizacion
practica: 3
duracion: "40 min"
---

# Práctica 3 — Commands y Skills en Acción

> [!abstract] Objetivo
> Crear un slash command y un agent skill para la misma tipo de tarea, y entender en la práctica cuándo usar cada herramienta.

---

## El escenario

Tienes un proyecto que crece. Dos tareas se vuelven repetitivas:
1. **Revisar el código antes de hacer commit** — la haces tú explícitamente, cuando quieres
2. **Mantener el CLAUDE.md actualizado** — debería ocurrir automáticamente cuando el código cambia

Estas dos necesidades tienen soluciones distintas según la teoría de [[Commands]]:

> - Usa **Command** cuando la tarea es simple y la controlas tú manualmente
> - Usa **Skill** cuando el flujo es complejo o quieres que el agente lo active solo

---

## Setup

```bash
# Carpeta para los commands (Claude Code)
mkdir -p .claude/commands

# Carpeta para el skill
mkdir -p .agents/skills/sync-docs
```

> [!info] Si usas OpenCode
> Los commands van en `.opencode/commands/`. Los skills en `.agents/skills/` (compatible con ambas herramientas).

---

## Parte A — El Command: revisor de código pre-commit (15 min)

Un slash command es perfecto aquí: es una revisión que tú decides cuándo lanzar, con un archivo concreto como argumento.

Crea `.claude/commands/revisar.md`:

```markdown
---
description: Revisa el código del archivo especificado antes de hacer commit
---

Analiza el archivo $ARGUMENTS y genera un informe con este formato exacto:

## Revisión de $ARGUMENTS

### Bugs potenciales
[Lista numerada. Si no hay ninguno, escribe "Ninguno detectado."]

### Problemas de legibilidad
[Nombres confusos, funciones demasiado largas, lógica no obvia]

### Vulnerabilidades de seguridad
[Inputs sin validar, credenciales hardcodeadas, inyecciones. Si no hay, dilo.]

### Veredicto
**LISTO PARA COMMIT** o **REVISAR ANTES DE COMMIT**
[Una frase explicando el veredicto]

---
No propongas cambios de estilo ni refactoring. Solo reporta problemas reales.
Si el archivo no existe o está vacío, avísame y detente.
```

**Pruébalo** con el archivo Python de la práctica anterior:

```
/revisar notas.py
```

Intenta también con un archivo que tenga algún problema obvio (una variable sin usar, un input directo en una query, etc.) y verifica que el command lo detecta.

---

## Parte B — El Skill: sincronización de documentación (25 min)

Ahora el caso complejo: quieres que el agente actualice el `CLAUDE.md` **de forma proactiva** cada vez que el proyecto cambie significativamente. Eso requiere un skill con descripción que lo active automáticamente.

### Paso 1 — Crear el skill

Crea `.agents/skills/sync-docs/skill.md`:

```markdown
---
name: sync-docs
description: >
  Úsame cuando el usuario haya añadido funcionalidades nuevas, cambiado 
  la estructura del proyecto, instalado dependencias nuevas, o cuando pida 
  explícitamente actualizar la documentación o el CLAUDE.md. También 
  actívame si detectas que el CLAUDE.md no refleja el estado actual del código.
---

# Sincronización de documentación

Sigue estos pasos en orden:

## 1. Lee el estado actual
- Lee el `CLAUDE.md` existente (si lo hay)
- Lee todos los archivos de código principal del proyecto
- Ejecuta `git diff HEAD --stat` para ver qué cambió recientemente (si hay git)

## 2. Detecta discrepancias
Identifica qué partes del `CLAUDE.md` ya no son ciertas:
- ¿Hay dependencias nuevas no documentadas?
- ¿Hay funciones o módulos nuevos que no están descritos?
- ¿Las convenciones documentadas siguen siendo las que usa el código?

## 3. Propón cambios
Muestra al usuario exactamente qué líneas del `CLAUDE.md` cambiarías y por qué.
Espera su confirmación antes de escribir nada.

## 4. Actualiza el CLAUDE.md
Solo actualiza lo que cambió. No reformatees todo el archivo si no es necesario.
Informa de qué secciones modificaste al final.
```

### Paso 2 — Compara la activación

**Activación manual del skill:**
```
Actualiza el CLAUDE.md con los cambios que hice hoy.
```

**Activación automática — prueba escribir esto:**
```
Añadí un módulo nuevo para exportar notas a PDF. ¿Está todo al día?
```

El agente debería detectar que esta solicitud coincide con la descripción del skill y activarlo sin que lo menciones explícitamente.

> [!example] Cómo verificar que el skill se activó
> En Claude Code, verás `/skills sync-docs` o una mención al skill en el razonamiento del agente. En OpenCode, aparecerá en el log de herramientas.

---

## La comparativa en tu propia experiencia

Ahora que creaste ambas herramientas, completa esta tabla con lo que observaste:

| | `/revisar` (Command) | `sync-docs` (Skill) |
|---|---|---|
| ¿Cómo lo activaste? | | |
| ¿Recibió argumentos? | | |
| ¿Lo lanzaste tú o el agente? | | |
| ¿Cuántos pasos tiene? | | |
| ¿Podría activarse solo? | | |

---

## Cuándo usar cada uno — regla práctica

> [!tip] La pregunta decisiva
> **¿Quién decide cuándo empieza la tarea?**
> - Siempre tú → **Command** (`/revisar`, `/commit`, `/pr`)
> - El agente según el contexto → **Skill** (sync-docs, build-test, frontend-design)

---

## Ver también

- [[Commands]] — especificación completa de slash commands
- [[Skills]] — estructura de skills y cuándo se activan automáticamente
- [[Practica 4 - MCP el Enchufe Universal]] → siguiente práctica
