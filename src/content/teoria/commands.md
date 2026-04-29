---
title: Commands y Skills — Comparativa
tags:
  - teoria
  - commands
  - skills
  - automatizacion
aliases:
  - Slash Commands
  - Commands
---

> [!tip] Ver también
> [[Skills]] para la especificación técnica detallada de Agent Skills.

## 1. Comandos Slash (Custom Commands)

Son atajos definidos por el usuario para ejecutar tareas específicas y repetitivas de forma manual.

- **Ubicación:** Se guardan como archivos Markdown (`.md`) en la carpeta `.claude/commands/`  o `.opencode/commands/` 
    
- **Estructura:** El nombre del archivo determina el comando (ej. `fix_issue.md` se ejecuta como `/fix_issue`).
    
- **Funcionamiento:**
    
    - Pueden recibir **argumentos** (ej. un número de issue de GitHub o una ruta de archivo).
        
    - Permiten especificar qué herramientas debe usar la IA.
        
    - Se pueden definir reglas de seguridad (ej. "detenerse si un paso falla").
        
- **Carga de contexto:** Claude carga metadatos (nombre y descripción) al inicio, pero solo carga el contenido completo del archivo en el contexto cuando el usuario ejecuta el comando manualmente.
    

---

## 2. Claude Skills (Habilidades)

Son mini-proyectos de automatización más complejos que pueden activarse de forma autónoma.

- **Ubicación:** Su núcleo es el archivo `skill.md` dentro de la carpeta de habilidades.
    
- **Componentes:** A diferencia de los comandos, un Skill puede ser una carpeta que contiene:
    
    - `skill.md`: Instrucciones principales.
        
    - **Referencias:** Fragmentos de código o plantillas.
        
    - **Scripts:** Archivos ejecutables que Claude invoca durante la tarea.
        
- **La Importancia de la Descripción:** Es crítica. Debe explicar **qué hace** la habilidad y **en qué momento exacto** debe activarse.
    
- **Activación:** Puede ser manual (mencionándolo) o **automática** (Claude decide usarlo si la solicitud del usuario coincide con la descripción del skill).
    

---

## 3. Comparativa Técnica y Funcionamiento Interno

|**Característica**|**Comandos Slash (/)**|**Claude Skills**|
|---|---|---|
|**Activación**|Exclusivamente manual.|Automática (por contexto) o manual.|
|**Argumentos**|Sí (ej. `/comando [arg]`).|No soporta argumentos directos.|
|**Carga de Archivos**|Carga el archivo completo al ejecutar.|Carga archivos bajo demanda (on-demand).|
|**Límite de ejecución**|Uno a la vez.|Sin límite (varios activos simultáneamente).|
|**Uso de Sub-agentes**|Limitado.|Alta capacidad (cada sub-agente tiene su propio contexto).|

---

## 4. ¿Cuándo usar cada uno?

### Usar Comandos Slash si:

- La tarea es **simple y repetitiva**.
    
- Necesitas pasar datos específicos como **argumentos** (IDs, versiones, rutas).
    
- Quieres tener el **control total** de cuándo empieza la tarea.
    
- Toda la instrucción cabe en un solo archivo Markdown corto.
    

### Usar Claude Skills si:

- El flujo de trabajo tiene **múltiples pasos** complejos.
    
- Necesitas recursos externos como **scripts de apoyo** o plantillas extensas.
    
- Quieres que Claude sea **proactivo** (ej. que optimice el SEO automáticamente al detectar cambios en el frontend sin que se lo pidas cada vez).
    
- La tarea requiere el uso de **sub-agentes** para mantener contextos separados y limpios.
    

---

## 5. Colaboración y Alcance

Ambas herramientas son fáciles de compartir en equipo:

- **Ámbito de Proyecto:** Si se incluyen en la carpeta del código y se suben al repositorio (commit), cualquier desarrollador que descargue el proyecto tendrá acceso a ellos.
    
- **Ámbito Personal:** Se pueden configurar de forma global para que estén disponibles en todos tus proyectos locales.
    

> [!TIP]
> 
> Para tareas de "mantenimiento" usa **Skills**. Para tareas de "acción directa" usa **Comandos**.

