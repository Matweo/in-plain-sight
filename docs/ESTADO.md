# Estado del proyecto

Última actualización: 2026-12-30 · Cristian

## Iteración activa

Iteración 1 (semanas 1 y 2): base de la extensión y análisis de URL. Inicio: 28 de diciembre de 2026, con cierre previsto el 10 de enero de 2027.

Meta: la extensión carga en Chrome, analiza la URL de la pestaña activa cuando el usuario lo pide y sus pruebas unitarias pasan.

## Qué funciona hoy

- Estructura del repositorio con la base de la extensión (Manifest V3, esbuild, Vitest). La integración continua pasa en GitHub Actions.
- La extensión carga en Chrome y muestra la ventana con el botón Analizar; el análisis todavía no está implementado.
- La rama main está protegida con la regla "Proteger main": no se puede borrar ni recibir force push, todo cambio entra por PR con una aprobación (las aprobaciones viejas se descartan con cada commit nuevo) y deben pasar los chequeos `extension` y `banco-de-pruebas` con la rama al día. Nadie está exento, tampoco el dueño del repositorio.
- La app de Atlassian (GitHub for Jira) está instalada en el repositorio: las ramas, commits y PR que lleven la clave KAN-n aparecen dentro de la tarea.
- Repositorio de referencias: esquema JSON validado y los diez sitios con dominios oficiales, marcas y tres páginas públicas verificadas (docs/sitios-de-referencia.md). Faltan las firmas (KAN-24, KAN-28).
- La rama `desarrollo` reúne lo que espera revisión. Ver docs/CONVENCIONES.md.
- Jira configurado: 10 épicas y 38 tareas (KAN-4 a KAN-51).

## En curso

| Tarea | Responsable | Situación |
|---|---|---|
| KAN-14 Precisar requisitos y arquitectura local | Cristian, revisa Jimmy | Borradores en docs/requisitos.md, docs/arquitectura.md y docs/decisiones/, en revisión |
| KAN-16 Definir esquema de referencias y protocolo de prueba | Cristian, revisa Jimmy | data/referencias/ y docs/protocolo-de-prueba.md, en revisión |
| KAN-17 Confirmar los diez sitios y sus tres páginas públicas | Cristian, revisa Jimmy | docs/sitios-de-referencia.md y decisión 006, en revisión |
| KAN-51 Correcciones del jurado en el documento | Cristian, revisa Jimmy | docs/documento/ y docs/correcciones-jurado.md; falta confirmar el título con el director |

KAN-15 quedó terminada. Las otras tres tareas de la iteración 1 están en Por hacer:

| Tarea | Responsable |
|---|---|
| KAN-18 Comprobar el procesamiento de imágenes en el service worker | Jimmy |
| KAN-19 Implementar el análisis inicial de URL | Jimmy |
| KAN-20 Especificar la firma DOM y el cálculo de Jaccard | Jimmy |

## Decisiones pendientes

- 001 Procesamiento de imágenes sin documento offscreen (KAN-18, Jimmy).
- 002 Firma DOM y cálculo de Jaccard (KAN-20, Jimmy).
- 003 Reglas de decisión, asociación y no concluyente (KAN-25, Jimmy, iteración 2).
- 004 Zoom y tamaño de ventana en la captura (por asignar).
- 005 Permisos de la versión de pruebas (por asignar).
- 006 Ajustes a los sitios de la tabla A5 (KAN-17, Cristian).

Las seis tienen un borrador en docs/decisiones/ con estado "propuesta".

## Defectos conocidos

- El extractor DOM se compila vacío y devolvería `undefined` (KAN-22). El arreglo probado está en docs/arquitectura.md.
- Las páginas internas del navegador devuelven `no_concluyente` en lugar de no analizable (KAN-19).

## Pendientes de organización

- Jimmy revisa lo acumulado: los PR #1 y #2, o un solo PR de `desarrollo` a main, que los contiene.
- Reprogramar la reunión: decisiones 003 a 006, y puntos [P] de requisitos y protocolo.
- Poner en el tablero de Jira los límites de trabajo en progreso de docs/CONVENCIONES.md (se hace a mano en la configuración del tablero, Columnas).

## Bloqueos

- Ninguno.
