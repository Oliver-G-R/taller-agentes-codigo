---
title: MCP — Model Context Protocol
tags:
  - teoria
  - mcp
  - herramientas
  - integraciones
aliases:
  - MCP
  - Model Context Protocol
---

# MCP — Model Context Protocol

> [!abstract]
> MCP es el estándar abierto que permite a los agentes de IA conectarse con herramientas externas: bases de datos, navegadores, APIs, servicios cloud y cualquier programa que exponga un servidor MCP.

---

## La analogía: enchufes universales

Antes de MCP, cada herramienta de IA tenía su propia forma de integrarse con el mundo. Era como tener enchufes diferentes en cada país.

**MCP es el adaptador universal.** Un servidor MCP expone herramientas con un formato estándar; cualquier cliente MCP (OpenCode, Claude Code, Cursor, etc.) puede usarlas sin configuración especial.

```
[Agente IA] ←→ [MCP Client] ←→ [MCP Server] ←→ [Herramienta]
```

---

## Tipos de MCP Servers más útiles

### Para desarrollo

| Server | Qué hace | Caso de uso |
|--------|----------|-------------|
| **Context7** | Documentación actualizada de frameworks | Evitar alucinaciones por docs viejas |
| **Chrome DevTools** | Controlar un navegador real | Debug de frontend, scraping, testing |
| **Test Sprite** | Testing autónomo en la nube | CI/CD inteligente con grabación de errores |
| **GitHub** | Leer/escribir issues, PRs, repos | Automatizar workflow de git |
| **PostgreSQL / SQLite** | Queries a bases de datos | Agentes con acceso a datos reales |

### Para productividad

| Server | Qué hace |
|--------|----------|
| **Filesystem** | Acceso controlado a carpetas del sistema |
| **Slack / Discord** | Enviar mensajes o leer canales |
| **Google Drive** | Leer y escribir documentos |
| **Notion** | Interactuar con bases de datos Notion |

---

## Cómo configurar un MCP en OpenCode

Los MCP se configuran en el archivo global `opencode.jsonc`:

**Ubicación:**
- **macOS/Linux:** `~/.config/opencode/opencode.jsonc`
- **Windows:** `%USERPROFILE%\.config\opencode\opencode.jsonc`

**Ejemplo de configuración:**

```jsonc
{
  "mcp": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"]
    },
    "chrome": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-puppeteer"]
    }
  }
}
```

> [!tip] Sin reiniciar
> Los cambios en `opencode.jsonc` se aplican al iniciar una nueva sesión. Usa `/status` para verificar qué MCP servers están activos.

---

## MCP vs Skills: la diferencia clave

> [!important] No confundirlos
> Son complementarios, no equivalentes.

| | [[Skills\|Agent Skills]] | MCP Servers |
|---|---|---|
| **Qué son** | Instrucciones de comportamiento | Herramientas / conectores |
| **Formato** | Archivos `.md` | Procesos externos (Node, Python, etc.) |
| **Dan al agente** | *Cómo* trabajar | *Qué puede hacer* |
| **Ejemplo** | "Siempre escribe tests unitarios" | "Puedes abrir Chrome y hacer click" |

Un Skill puede **invocar** un MCP, pero no son lo mismo.

---

## Seguridad con MCP

> [!danger] Permisos y confianza
> Un MCP server tiene acceso a tu sistema con los mismos permisos que el proceso que lo ejecuta.
> - Solo instala servers de fuentes confiables
> - Revisa el código antes de ejecutar servers de terceros
> - Usa `--allow` / `--deny` en OpenCode para limitar qué herramientas puede usar el agente

---

## Flujo práctico con Context7

Context7 provee documentación actualizada de frameworks directamente al agente:

```
Usuario: "Crea un componente React con Suspense"
    ↓
Agente detecta que necesita docs de React
    ↓
Llama a Context7 MCP → obtiene docs actuales de React 19
    ↓
Genera código correcto sin alucinaciones
```

---

## Ver también

- [[Open code#5. Integración con MCP (Model Context Protocol)|Configuración de MCP en OpenCode]]
- [[Arquitectura de un Agente]] — dónde encajan los MCP en la arquitectura
- [[Practica 4 - MCP en Accion]] — ejercicio práctico
