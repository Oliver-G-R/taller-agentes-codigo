---
title: OpenCode — Guía de Referencia
tags:
  - teoria
  - opencode
  - herramientas
aliases:
  - OpenCode
  - Open code
---
 
## 1. ¿Qué es OpenCode?

**OpenCode** es un agente de IA de código abierto diseñado para ejecutarse principalmente en la terminal. A diferencia de herramientas cerradas, permite conectar cualquier modelo inteligente (GPT-4, Claude, modelos locales a través de Ollama, etc.) mediante una interfaz versátil con soporte para múltiples sesiones y personalización profunda.

---

## 2. Instalación y Configuración Inicial

### Requisitos previos

- **Node.js:** Es obligatorio tener instalado Node.js (se recomienda la versión LTS).
    
- **Comandos de verificación:**
    
    - `node --version`
        
    - `npm --version`
        

### Instalación de OpenCode

Ejecuta en tu terminal:

Bash

```
npm install -g opencode
```

### Autenticación (Login)

Para usar modelos de pago (OpenAI, Anthropic, etc.), usa:

Bash

```
opencode auth login
```

- Selecciona tu proveedor (ej. `Chat GPT Pro Plus` o `Anthropic`).
    
- Sigue la URL de autorización en el navegador y copia la clave si es necesario.
    

---

## 3. Comandos Esenciales en la Terminal

Una vez dentro de `opencode`, puedes usar comandos precedidos por un slash (`/`):

- **`/init`**: Escanea tu proyecto y genera un archivo `agents.md` (o `agents.md`). Este archivo sirve como contexto base para que la IA entienda tu estructura de archivos y dependencias sin que tengas que explicárselo.
    
- **`/models`**: Permite intercambiar el modelo de IA en tiempo real.
    
- **`/sessions`**: Lista las sesiones activas.
    
- **`/new`**: Crea un nuevo chat/sesión desde cero.
    
- **`/export`**: Exporta la transcripción de la sesión actual a un archivo Markdown.
    
- **`/status`**: Muestra el estado de herramientas y plugins activos.
    

### Atajos de Teclado (Keyboard Shortcuts)

- **`Tab`**: Cambia entre el modo **Plan** (planificación) y **Build** (ejecución de código).
    
- **`Ctrl + P`**: Abre la paleta de comandos (Command Palette).
    
- **`Ctrl + X` + `N`**: Nueva sesión.
    
- **`Ctrl + X` + `L`**: Cambiar entre sesiones.
    
- **`Ctrl + W`**: Borrar palabra completa.
    
- **`Ctrl + U`**: Borrar línea completa.
    

---

## 4. Modos de Trabajo: Plan vs. Build

|**Modo**|**Función**|**Uso ideal**|
|---|---|---|
|**Plan**|La IA elabora una serie de pasos y hace preguntas aclaratorias antes de tocar el código.|Tareas complejas, cambios de arquitectura o specs iniciales.|
|**Build**|La IA ejecuta acciones directamente: crea archivos, instala paquetes o modifica código.|Implementación rápida de funciones o corrección de bugs.|

---

## 5. Integración con MCP (Model Context Protocol)

Los **[[MCP - Model Context Protocol|MCP]]** permiten que la IA controle herramientas externas. Se configuran en el archivo global `opencode.jsonc` (ubicado en `~/.config/opencode/` o `%USERPROFILE%\.config\opencode\`).

### Ejemplos de MCP configurables:

1. **Context 7:** Proporciona documentación actualizada de frameworks para evitar alucinaciones por datos antiguos.
    
2. **Chrome DevTools:** Permite que la IA abra una instancia de Chrome, navegue, vea errores de consola y testee el frontend.
    
3. **Test Sprite:** Un framework de testing autónomo que genera y ejecuta planes de prueba en la nube o local, grabando videos de los fallos encontrados.
    

---

## 6. Uso de Agent Skills

Los **Skills** son archivos `.md` con instrucciones de "mejores prácticas" (diseño UI, seguridad, SEO). → Ver [[Skills]] para la especificación completa.

- Para instalar skills de la comunidad: `npx skills.sh install [nombre-del-skill]`
    
- Se guardan en `.agents/skills/`.
    
- **Ejemplo:** Puedes llamar a un skill de diseño escribiendo: `Mejora el dashboard usando /interface-design`.
    

---

