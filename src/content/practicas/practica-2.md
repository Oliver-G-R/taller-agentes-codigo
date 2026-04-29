---
title: "Práctica 2: El Contexto que Guía al Agente"
tags:
  - practica
  - claude-md
  - arquitectura
  - contexto
practica: 2
duracion: "30 min"
---

# Práctica 2 — El Contexto que Guía al Agente

> [!abstract] Objetivo
> Experimentar cómo la capa de instrucciones del sistema (el `CLAUDE.md`) cambia el comportamiento del agente — comparando el antes y el después con el mismo proyecto.

---

## Por qué importa esto

En la [[Arquitectura de un Agente]] viste que el agente recibe instrucciones en tres niveles:

| Nivel | Fuente | Cuándo actúa |
|-------|--------|--------------|
| Sistema | Configuración del proveedor | Siempre |
| **Proyecto** | **`CLAUDE.md` / `agents.md`** | **Toda la sesión** |
| Conversación | Tu prompt | Solo ese momento |

El `CLAUDE.md` es la diferencia entre un agente que conoce tu proyecto y uno que llega de cero cada vez. Es **memoria persistente fuera de la ventana de contexto**.

---

## El proyecto base

Usa la app de notas de la [[Practica 1 - Tu Primer Proyecto con un Agente]] (o crea una carpeta nueva con un proyecto similar tuyo). Lo importante es tener código real donde comparar.

---

## Experimento A — Sin CLAUDE.md (5 min)

Asegúrate de que no existe ningún `CLAUDE.md` en la carpeta. Abre el agente y escribe:

```
Añade validación: el título de una nota no puede estar vacío 
y no puede tener más de 50 caracteres.
```

Anota exactamente qué decisiones tomó el agente sin que se las dieras:
- ¿Dónde puso la validación? (¿en la función, en el main, en un módulo separado?)
- ¿Qué mensaje de error generó?
- ¿Escribió tests?
- ¿Añadió comentarios al código?

---

## Experimento B — Con CLAUDE.md bien escrito (25 min)

Ahora crea un `CLAUDE.md` en la raíz del proyecto. Este es el tuyo para esta app:

```markdown
# Gestor de Notas CLI

App de terminal para guardar y buscar notas de texto. Herramienta personal, 
no tiene usuarios externos.

## Stack
- Python 3.10+
- Sin dependencias externas (solo stdlib)
- Datos en `notas.json` en la misma carpeta

## Convenciones de código
- Funciones cortas: máximo 20 líneas por función
- Validaciones siempre al inicio de la función, antes de cualquier lógica
- Mensajes de error en español, claros para el usuario final
- Sin comments inline — los nombres de las funciones explican qué hacen

## Qué NO hacer
- No instalar librerías externas (click, typer, etc.)
- No crear clases — este proyecto usa solo funciones
- No escribir tests — es una herramienta personal, se testa manualmente

## Estructura de una nota en el JSON
{
  "titulo": "string, máx 50 chars",
  "contenido": "string",
  "fecha": "ISO 8601 string"
}
```

Abre una sesión nueva del agente y repite el mismo prompt:

```
Añade validación: el título de una nota no puede estar vacío 
y no puede tener más de 50 caracteres.
```

---

## Comparación directa

| Decisión del agente | Sin CLAUDE.md | Con CLAUDE.md |
|--------------------|---------------|---------------|
| ¿Dónde puso la validación? | | |
| ¿Escribió clases? | | |
| ¿Instaló alguna librería? | | |
| ¿Añadió tests? | | |
| ¿El mensaje de error está en español? | | |
| ¿Las funciones son cortas? | | |

> [!example] La diferencia clave
> Sin instrucciones, el agente hace suposiciones razonables pero genéricas. Con el `CLAUDE.md`, toma las mismas decisiones que tú tomarías — porque le diste tu criterio por escrito.

---

## Crea el CLAUDE.md de tu proyecto real

El ejercicio de cierre: escribe un `CLAUDE.md` para un proyecto tuyo de verdad. Estructura mínima:

```markdown
# [Nombre del proyecto]
[Una frase: qué hace y para quién]

## Stack
[Lenguajes, frameworks, versiones importantes]

## Convenciones de código
[Los 3-5 patrones que defines en code review]

## Qué NO hacer
[Las sorpresas que más te molestan encontrar en un PR]
```

Pruébalo en una sesión nueva. Si el agente hace algo que no esperabas, ajusta el `CLAUDE.md` hasta que el comportamiento sea predecible.

---

## Conexión con la arquitectura

Lo que acabas de hacer es configurar la **capa de instrucciones del sistema** de tu agente. Sin este archivo:
- El agente llega "en blanco" a cada sesión
- Toma decisiones de estilo arbitrarias
- No sabe qué convenciones son importantes para tu equipo

Con un buen `CLAUDE.md`, el agente se comporta como alguien que conoce el proyecto desde dentro.

---

## Ver también

- [[Arquitectura de un Agente]] — los tres niveles de instrucciones
- [[Que son los Agentes IA]] — el contexto como memoria de trabajo
- [[Open code]] — cómo genera el `CLAUDE.md` con `/init`
- [[Practica 3 - Commands y Skills en Accion]] → siguiente práctica
