# 004 · Zoom y tamaño de ventana en la captura

- Estado: propuesta
- Fecha: 2026-12-25
- Autor: borrador de KAN-14
- Tarea de Jira: por asignar (afecta a KAN-26, KAN-27 y KAN-28)

## Contexto

La tabla A1 dice que la captura se normaliza a 1366 × 768 y zoom del 100 %. Redimensionar la imagen no revierte el zoom ni la reorganización del contenido en otra ventana, así que en el equipo del usuario esas condiciones no se pueden garantizar. El jurado pidió acotar las conclusiones visuales a ventana, zoom y condiciones de captura.

## Opciones

1. Cambiar el zoom de la pestaña durante el análisis: altera lo que ve el usuario.
2. No tocar la pestaña y registrar las condiciones; si se alejan del estándar, avisar que la señal visual es menos fiable.
3. Igual que la 2, pero dejar la señal visual como ausente fuera de un rango definido.

## Decisión

Pendiente. Se propone la opción 2 para la extensión y condiciones fijas (1366 × 768, zoom del 100 %) en el banco de pruebas.

## Consecuencias

- RF-05 y la tabla A1 distinguen condiciones de prueba y condiciones de uso.
- Falta definir cómo se ajusta una ventana con otra proporción: recortar o deformar. La regla debe ser la misma para referencias y páginas.
