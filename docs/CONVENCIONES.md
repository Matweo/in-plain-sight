# Convenciones de trabajo

Todo cambio lleva la clave de su tarea de Jira (proyecto KAN) en la rama, el commit y el PR. Así cualquiera de los dos, o su asistente, puede seguir una tarea de punta a punta.

## Ramas

`tipo/KAN-n-descripcion-corta`

| Tipo | Para qué | Ejemplo |
|---|---|---|
| feature | Funcionalidad nueva | feature/KAN-19-analisis-inicial-url |
| fix | Corrección | fix/KAN-41-captura-pestana-cerrada |
| docs | Documentación y decisiones | docs/KAN-20-firma-dom |
| test | Pruebas o banco de pruebas | test/KAN-31-conjunto-calibracion |
| chore | Configuración, dependencias, integración continua | chore/KAN-15-estructura-repositorio |

## Commits

`KAN-n tipo: qué cambió, en presente`

Ejemplo: `KAN-21 feat: calcula la distancia de edición sobre la etiqueta principal`

## Pull requests

- Título: `KAN-n Título`.
- Descripción: qué cambia, por qué y cómo se probó (usar la plantilla).
- Se integra a main solo con la aprobación del otro integrante. Nadie aprueba su propio código.
- La integración continua debe pasar antes de pedir revisión.

## Trabajo asíncrono con la rama desarrollo

Regla temporal, propuesta el 2026-12-28. Permite que cada uno avance aunque el otro no esté disponible, sin cambiar la regla de main.

- `desarrollo` reúne el trabajo que espera revisión. Las ramas nuevas salen de ahí y sus PR apuntan ahí.
- Un PR entra a `desarrollo` cuando su autor lo leyó y la integración continua pasa. Cada tarea conserva su propio PR.
- main no cambia: solo recibe un PR desde `desarrollo` con la aprobación del otro integrante.
- En Jira, la tarea espera en Pruebas. Pasa a Hecho cuando el otro integrante la revisa y llega a main. Si Pruebas supera el límite de 3, se anota en la bitácora.
- Las tareas conservan su responsable. Si hay que tomar una del otro integrante, primero se le avisa y se deja un comentario en Jira.
- Las decisiones se registran como "propuesta" y se aceptan entre los dos.
- Al volver, basta con leer la bitácora y revisar el PR de `desarrollo` a main. Los comentarios se atienden en ramas nuevas.

## Jira

- Columnas: Backlog, Por hacer, En progreso, Pruebas, Hecho.
- Límites: 2 tareas en En progreso por persona (4 en total) y 3 en Pruebas.
- Etiquetas: iteración (`iteracion-1` a `iteracion-6` o `transversal`), responsable (`resp-cristian`, `resp-jimmy`, `resp-ambos`) y `jurado` para lo que viene del concepto del jurado.
- Una tarea pasa a Hecho cuando cumple su criterio de aceptación y tiene evidencia en el repositorio.

## Bitácora y estado

- docs/BITACORA.md: una entrada por sesión de trabajo, la más reciente arriba.
- docs/ESTADO.md: se reescribe cuando cambia el estado del proyecto.

Plantilla de entrada:

```markdown
## AAAA-MM-DD · Nombre
- Hecho: KAN-n qué se hizo (PR #n, estado)
- Decisiones: ninguna | docs/decisiones/NNN
- Pendiente: qué sigue
- Bloqueos: ninguno | cuál
```

## Decisiones

Un archivo por decisión en docs/decisiones/, numerado: `NNN-titulo.md`, con contexto, opciones, decisión y consecuencias. Ver la plantilla 000.
