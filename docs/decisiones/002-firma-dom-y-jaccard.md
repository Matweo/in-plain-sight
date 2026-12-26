# 002 · Firma DOM y cálculo de Jaccard

- Estado: propuesta (la cierra Jimmy en KAN-20)
- Fecha: 2026-12-25
- Autor: borrador de KAN-14
- Tarea de Jira: KAN-20

## Contexto

RF-04 incluye marcos incrustados y la tabla A1 no. A1 habla de proporción de enlaces y RF-04 no precisa la unidad. El jurado pidió definir los elementos del conjunto, su normalización y el tratamiento de los atributos dinámicos (apartado 3.3).

## Puntos por decidir

| Punto | Propuesta de partida | Razón |
|---|---|---|
| Marcos incrustados | Entran, solo como cantidad y categoría de destino, sin leer su contenido | Iguala A1 con RF-04 |
| Enlaces vacíos y externos | Proporción sobre el total de enlaces, con el total registrado | Es lo que dice A1 y permite comparar páginas de distinto tamaño |
| Conjunto para Jaccard | Shingles de k etiquetas consecutivas en la ruta, no la ruta completa desde la raíz | Un contenedor agregado cerca de la raíz cambia todas las rutas completas que cuelgan de él; con shingles solo cambian los tramos que lo cruzan. Esa es la variante "Estructura" de la Tabla 2 |
| Valor de k | Fijarlo en esta decisión, antes de calibrar | RNF-01 solo permite ajustar umbrales y márgenes |
| Atributos dinámicos | No entran `id`, `class`, `style` ni `data-*`; solo nombres de etiqueta | Cambian entre cargas |
| Nodos | Excluir `script`, `style`, `noscript` y `template`; decidir qué hacer con los nodos ocultos | La variante "Estructura" inserta nodos ocultos |
| Formularios, contraseñas, enlaces y marcos | Indicadores aparte, fuera del conjunto de Jaccard | A1 los separa: similitud estructural e indicadores estructurales |

## Decisión

Pendiente.

## Consecuencias

- RF-04 y la tabla A1 quedan con el mismo texto.
- KAN-16 define el campo de la firma DOM del esquema según esta decisión.
- KAN-22 implementa el extractor y la comparación.
- Regla fija: nunca se leen los valores escritos en formularios.
