---
title: "Práctica 1: Tu Primer Proyecto con un Agente"
tags:
  - practica
  - opencode
  - bucle-agente
  - fundamentos
practica: 1
duracion: "30 min"
---

# Práctica 1 — Tu Primer Proyecto con un Agente

> [!abstract] Objetivo
> Usar OpenCode o Claude Code en un proyecto real por primera vez y observar cómo el agente razona, usa herramientas y actúa de forma autónoma — en lugar de solo responder texto.

---

## Qué vas a experimentar

La diferencia fundamental entre un chatbot y un agente de código es que el agente **actúa**: lee archivos, ejecuta comandos y modifica código sin que tú hagas de intermediario.

En esta práctica vas a darle un objetivo al agente y vas a observar cómo lo descompone en pasos concretos.

---

## Paso 1 — Abre el agente en una carpeta vacía

```bash
mkdir gestor-notas && cd gestor-notas
opencode   # o: claude
```

Si usas Claude Code:
```bash
claude
```

---

## Paso 2 — Dale un objetivo completo (no instrucciones paso a paso)

Escribe este prompt tal como está — sin desglosarle los pasos:

```
Crea una pequeña aplicación de línea de comandos en Python para 
gestionar notas de texto. Debe permitir:
- Añadir una nota con un título y contenido
- Listar todas las notas guardadas
- Buscar notas por palabra clave

Guarda las notas en un archivo JSON local.
```

> [!warning] No le expliques cómo hacerlo
> La clave es darle un **objetivo**, no una lista de tareas. Observa cómo el agente descompone el problema él solo.

---

## Paso 3 — Traza el bucle en tiempo real

Mientras el agente trabaja, anota en papel qué ocurre. Busca exactamente este patrón de [[Que son los Agentes IA]]:

```
Objetivo → Razonar → Herramienta → Observar → Razonar → ...
```

Para cada acción visible:

| Iteración | ¿Qué decidió hacer? | ¿Qué herramienta usó? | ¿Qué obtuvo? |
|-----------|---------------------|----------------------|--------------|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| … | | | |

> [!example] Herramientas que probablemente verás
> - **Write** — crear archivos `.py` o `.json`
> - **Bash** — ejecutar `python notas.py` para verificar que funciona
> - **Read** — releer el código que acaba de escribir antes de modificarlo

---

## Paso 4 — Prueba la aplicación

Cuando el agente termine, ejecuta la app tú mismo:

```bash
# Añadir una nota
python notas.py add "Mi primera nota" "Contenido de prueba"

# Listar todas
python notas.py list

# Buscar
python notas.py search "prueba"
```

Si algo falla, simplemente díselo al agente:

```
El comando list no muestra nada aunque ya añadí una nota. Revísalo.
```

Observa cómo reacciona ante el error: ¿lee el archivo JSON? ¿Ejecuta el comando para reproducir el fallo?

---

## Paso 5 — Amplía el objetivo

Una vez que funcione lo básico, prueba esta segunda instrucción:

```
Añade la opción de eliminar una nota por su título. 
Si el título no existe, muestra un error claro.
```

Esta vez el agente tiene contexto previo (ya conoce el proyecto). Observa si el comportamiento cambia respecto a la primera vez.

---

## Reflexión

> [!example] Preguntas para cerrar
> - [ ] ¿Cuántas iteraciones del bucle contaste en el Paso 3?
> - [ ] ¿El agente ejecutó la app para verificar que funcionaba, o solo la escribió?
> - [ ] ¿En qué se diferencia esto de pedirle lo mismo a ChatGPT?
> - [ ] ¿Qué pasaría si cierras la sesión y abres una nueva? ¿Recuerda el proyecto?

La última pregunta conecta con el concepto de **contexto persistente** — lo que explorarás en la siguiente práctica.

---

## Ver también

- [[Que son los Agentes IA]] — el bucle que acabas de observar
- [[Arquitectura de un Agente]] — las herramientas que usó (Write, Bash, Read)
- [[Open code]] — referencia completa del agente que usaste
- [[Practica 2 - El Contexto que Guia al Agente]] → siguiente práctica
