# Estado del proyecto

Última actualización: 2026-12-15 · Cristian

## Iteración activa

Iteración 1 (semanas 1 y 2): base de la extensión y análisis de URL. Fecha de inicio por confirmar.

Meta: la extensión carga en Chrome, analiza la URL de la pestaña activa cuando el usuario lo pide y sus pruebas unitarias pasan.

## Qué funciona hoy

- Estructura del repositorio con la base de la extensión (Manifest V3, esbuild, Vitest) e integración continua.
- La extensión carga en Chrome y muestra la ventana con el botón Analizar; el análisis todavía no está implementado.
- Jira configurado: 10 épicas y 38 tareas (KAN-4 a KAN-51); las 7 de la iteración 1 están en Por hacer.

## En curso

| Tarea | Responsable |
|---|---|
| KAN-15 Configurar extensión, repositorio, integración continua y tablero | Cristian |

## Decisiones pendientes

- 001 Procesamiento de imágenes sin documento offscreen (KAN-18, Jimmy).
- 002 Firma DOM y cálculo de Jaccard (KAN-20, Jimmy).
- 003 Reglas de decisión, asociación y no concluyente (KAN-25, Jimmy, iteración 2).

## Bloqueos

- Jimmy aún no tiene acceso a Jira ni al repositorio.
