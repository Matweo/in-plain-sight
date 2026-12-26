# Estado del proyecto

Última actualización: 2026-12-25 · Cristian

## Iteración activa

Iteración 1 (semanas 1 y 2): base de la extensión y análisis de URL. Fecha de inicio por confirmar.

Meta: la extensión carga en Chrome, analiza la URL de la pestaña activa cuando el usuario lo pide y sus pruebas unitarias pasan.

## Qué funciona hoy

- Estructura del repositorio con la base de la extensión (Manifest V3, esbuild, Vitest). La integración continua pasa en GitHub Actions.
- La extensión carga en Chrome y muestra la ventana con el botón Analizar; el análisis todavía no está implementado.
- La rama main está protegida con la regla "Proteger main": no se puede borrar ni recibir force push, todo cambio entra por PR con una aprobación (las aprobaciones viejas se descartan con cada commit nuevo) y deben pasar los chequeos `extension` y `banco-de-pruebas` con la rama al día. Nadie está exento, tampoco el dueño del repositorio.
- La app de Atlassian (GitHub for Jira) está instalada en el repositorio: las ramas, commits y PR que lleven la clave KAN-n aparecen dentro de la tarea.
- Jira configurado: 10 épicas y 38 tareas (KAN-4 a KAN-51).

## En curso

Ninguna tarea. KAN-15 quedó terminada; las otras seis de la iteración 1 están en Por hacer:

| Tarea | Responsable |
|---|---|
| KAN-14 Precisar requisitos y arquitectura local | Ambos (sin asignar en Jira) |
| KAN-16 Definir esquema de referencias y protocolo de prueba | Cristian |
| KAN-17 Confirmar los diez sitios y sus tres páginas públicas | Cristian |
| KAN-18 Comprobar el procesamiento de imágenes en el service worker | Jimmy |
| KAN-19 Implementar el análisis inicial de URL | Jimmy |
| KAN-20 Especificar la firma DOM y el cálculo de Jaccard | Jimmy |

## Decisiones pendientes

- 001 Procesamiento de imágenes sin documento offscreen (KAN-18, Jimmy).
- 002 Firma DOM y cálculo de Jaccard (KAN-20, Jimmy).
- 003 Reglas de decisión, asociación y no concluyente (KAN-25, Jimmy, iteración 2).

## Pendientes de organización

- Jimmy revisa y aprueba el PR #1 (estado y bitácora de KAN-15).
- Confirmar la fecha de inicio de la iteración 1.
- Poner en el tablero de Jira los límites de trabajo en progreso de docs/CONVENCIONES.md (se hace a mano en la configuración del tablero, Columnas).

## Bloqueos

- Ninguno.
