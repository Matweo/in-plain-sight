# 003 · Reglas de decisión, asociación y no concluyente

- Estado: propuesta (la cierra Jimmy en KAN-25, iteración 2)
- Fecha: 2026-12-25
- Autor: borrador de KAN-14
- Tarea de Jira: KAN-25

## Contexto

El jurado pidió definir operativamente bajo, medio y alto, los umbrales por señal, la regla de asociación y las condiciones exactas de no concluyente antes de la prueba final (apartado 3.2). El anteproyecto no define cuándo un resultado es bajo.

## Punto que conviene resolver primero

Según A3, RF-07, CF-08 y el propio concepto del jurado, una página que no se parece a ninguna referencia es no concluyente. Aplicado al conjunto de prueba final:

| Páginas legítimas | Cantidad | Resultado esperado si no hay semejanza |
|---|---|---|
| De los dominios oficiales | 10 | Pueden recibir bajo |
| De otros sitios del sector | 20 | No concluyente |
| De otros sectores | 10 | No concluyente |

Si se confirma esa lectura, la cobertura de la clase legítima rondaría 10 de 40 aunque el sistema funcione bien, y la tasa de falsos positivos se calcularía sobre muy pocos casos. En calibración pasa lo mismo: 10 de 20.

## Opciones

1. Mantener la regla y explicar en el protocolo que esas abstenciones son el comportamiento esperado, con cobertura y aciertos sobre el total por subgrupo de páginas legítimas.
2. Definir una condición estricta de bajo para páginas sin semejanza. Contradice CF-08 y el texto que recomendó el jurado, por lo que habría que consultarlo con el director.

## Decisión

Pendiente. Se propone la opción 1, que respeta las fuentes de verdad.

Propuesta de reglas, escrita también en la Tabla C9 del anteproyecto (KAN-51):

| Resultado | Condición |
|---|---|
| Bajo | El dominio registrable coincide con un dominio oficial |
| Medio | Dominio no oficial, una sola señal activada y al menos un indicador de apoyo de otra señal |
| Alto | Dominio no oficial y dos o más señales activadas para la misma referencia |
| No concluyente | Ninguna señal activada, empate, una sola señal sin apoyo, señal ausente que impide decidir, o más de 5 s |

Si cambia, hay que actualizar la Tabla C9.

## Consecuencias

- KAN-16 y KAN-26 deben separar en el registro los tres subgrupos de páginas legítimas.
- RF-06, RF-07 y los textos de RF-08 se cierran con esta decisión.
