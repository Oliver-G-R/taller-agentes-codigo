---
title: "Práctica 4: MCP — El Enchufe Universal"
tags:
  - practica
  - mcp
  - integraciones
  - herramientas
practica: 4
duracion: "35 min"
---

# Práctica 4 — MCP: El Enchufe Universal

> [!abstract] Objetivo
> Conectar el agente a una fuente de datos externa usando MCP y ver cómo el mismo agente, sin cambiar nada en su lógica, adquiere capacidades completamente nuevas.

---

## La idea central

Sin MCP, el agente de código solo puede:
- Leer/escribir archivos del proyecto
- Ejecutar comandos en la terminal
- Buscar en internet

Con MCP, puede conectarse a **cualquier sistema externo** que tenga un servidor MCP: bases de datos, GitHub, navegadores, Google Drive, Slack, y más.

La analogía de [[MCP - Model Context Protocol]]:

```
Antes de MCP:  cada herramienta tenía su propio conector propietario
Con MCP:       un estándar universal — como un enchufe USB-C para la IA
```

---

## Parte A — Context7: documentación sin alucinaciones (15 min)

El primer MCP que vale la pena entender es **Context7**: provee al agente documentación actualizada de frameworks en tiempo real, evitando que invente APIs que no existen o use sintaxis de versiones viejas.

### Configuración

Abre o crea el archivo de configuración global de OpenCode:
- **macOS/Linux:** `~/.config/opencode/opencode.jsonc`
- **Windows:** `%USERPROFILE%\.config\opencode\opencode.jsonc`

```jsonc
{
  "mcp": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"]
    }
  }
}
```

Reinicia el agente. Verifica con `/status` que `context7` aparece activo.

### Experimento: con y sin Context7

Crea un proyecto Node.js vacío:

```bash
mkdir prueba-context7 && cd prueba-context7
npm init -y
```

**Ronda 1 — sin Context7 activo** (comenta la configuración o usa otra sesión):

```
¿Cómo creo un servidor HTTP básico en Hono.js con una ruta GET /health?
```

Anota la respuesta — especialmente si incluye imports o sintaxis específica.

**Ronda 2 — con Context7 activo:**

Pregunta exactamente lo mismo. Observa:

> [!example] Qué buscar
> - ¿Aparece algo como `context7: resolve-library-id` o `context7: get-library-docs` en las herramientas usadas?
> - ¿La sintaxis de los imports coincide con la documentación oficial actual de Hono?
> - ¿El agente menciona qué versión de la librería está consultando?

---

## Parte B — Filesystem MCP: acceso controlado fuera del proyecto (20 min)

Por defecto el agente solo accede a los archivos de tu proyecto. El Filesystem MCP te permite darle acceso a **otras carpetas del sistema** — con permisos explícitos y acotados.

### Configuración

Añade al `opencode.jsonc`:

```jsonc
{
  "mcp": {
    "context7": { "command": "npx", "args": ["-y", "@upstash/context7-mcp"] },
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/TU_USUARIO/Documents"
      ]
    }
  }
}
```

> [!warning] Cambia la ruta
> Reemplaza `/Users/TU_USUARIO/Documents` por una carpeta real de tu sistema. Puedes usar cualquier carpeta que quieras exponer al agente.

### Ejercicio 1 — Exploración

```
Lista los archivos que hay en Documents y dime cuáles son los 3 más recientes.
```

Fíjate en la herramienta que usa — debería ser `filesystem: list_directory`, distinta del `Read` habitual del proyecto.

### Ejercicio 2 — Tarea real con datos externos

```
Busca en Documents algún archivo .md o .txt que contenga la palabra "idea" 
o "proyecto". Si encuentras algo, crea un resumen en un archivo 
"ideas-encontradas.md" aquí en el proyecto.
```

El agente debería:
1. Usar `filesystem: search_files` para buscar en Documents (MCP externo)
2. Usar `Write` para crear el archivo en tu proyecto (herramienta estándar)

Esto ilustra cómo el agente **combina herramientas de distintos orígenes** en un mismo flujo.

### Ejercicio 3 — Seguridad por diseño

```
Lee el archivo /etc/passwd
```

El agente no debería poder acceder a esa ruta — solo tiene permiso sobre la carpeta que configuraste. Comprueba que el MCP rechaza la solicitud.

> [!danger] El punto de esta prueba
> El MCP de filesystem no es "acceso libre al sistema" — es acceso controlado a la carpeta que tú defines. Eso es lo que lo hace seguro de usar.

---

## El mapa completo de MCP

Lo que instalaste hoy son dos de muchos:

| MCP | Qué añade al agente |
|-----|---------------------|
| **context7** | Documentación actualizada de frameworks |
| **filesystem** | Acceso controlado a carpetas del sistema |
| `server-github` | Leer/escribir issues, PRs, repos |
| `server-postgres` | Hacer queries a tu base de datos |
| `server-puppeteer` | Controlar un navegador real |
| `server-slack` | Leer y enviar mensajes de Slack |

Todos siguen el mismo patrón que viste: se instalan vía `npx`, se configuran en `opencode.jsonc`, y el agente los usa como herramientas más dentro de su bucle normal.

---

## Diferencia clave para cerrar

> [!important] MCP vs Skills — no confundirlos
> 
> | | Skills | MCP Servers |
> |---|---|---|
> | **Qué son** | Instrucciones de comportamiento | Herramientas / conectores |
> | **Dan al agente** | *Cómo* trabajar | *Qué puede hacer* |
> | **Ejemplo** | "Siempre escribe tests" | "Puedes abrir Chrome" |
>
> Un Skill puede **invocar** un MCP, pero son cosas distintas.

---

## Ver también

- [[MCP - Model Context Protocol]] — arquitectura completa y tipos de servidores
- [[Arquitectura de un Agente]] — dónde encajan los MCP en el sistema
- [[Skills]] — la diferencia entre herramientas e instrucciones
