# Correcciones del jurado en el anteproyecto

- Estado: borrador para revisión cruzada (KAN-51)
- Fecha: 2026-12-30
- Archivos: docs/documento/Anteproyecto-InPlainSight-con-cambios.docx (control de cambios) y docs/documento/Anteproyecto-InPlainSight-corregido.docx (limpio)

El Word de partida se obtuvo convirtiendo el PDF. Se reconstruyó sin cambiar el texto y después se marcaron las correcciones. Al rechazar todos los cambios se recupera el texto original.

| Observación del jurado | Qué se hizo | Dónde | Estado |
|---|---|---|---|
| Título alineado con el alcance | Título recomendado en el documento de contexto | Portadas | Falta confirmación del director |
| Pregunta y objetivo general | Redacción propuesta por el jurado | 1.2 y 1.4.1 | Hecho |
| Objetivos específicos y resultados verificables | Redacción del jurado y párrafo con los resultados de cada objetivo | 1.4.2 | Hecho |
| "Hipótesis" | Pasa a "Estrategia de contrastación"; no se presupone superioridad | 1.2 | Hecho |
| Beneficio para usuarios e innovación | Beneficio como esperado, sin pruebas con usuarios; innovación precisada | 1.1, 1.3, A3 | Hecho |
| Alcance y riesgo bajo | No es detección general; el nivel bajo no certifica | Resumen, introducción, 1.5, A3, RF-08 | Hecho |
| Justificación de métricas y límites de pHash e histograma | Sección nueva | 2.1.5 | Hecho |
| Firma DOM y Jaccard; marcos incrustados | Sección nueva; A1 y RF-04 quedan iguales | 2.1.6, A1, C3 | Propuesta, la cierra KAN-20 |
| Permiso offscreen frente a RNF-05 | Procesamiento en el service worker; plan si la prueba falla | 2.1.4, B2, C4 | Propuesta, la cierra KAN-18 |
| Diseño metodológico de la evaluación | Unidad, etiqueta, condiciones, selección, procedimiento y tamaño de muestra | 3.1 y 3.7.1 | Hecho |
| Niveles de riesgo, umbrales, asociación y no concluyente | Tabla nueva | 3.7.2 y C9 | Propuesta, la cierra KAN-25 |
| Tamaño de los conjuntos | 40 y 80 clones en total, 4 y 8 por sitio | Tabla 1 y 3.7.3 | Hecho |
| Clones fieles como control positivo | Aclarado | 3.7.3 | Hecho |
| Denominadores, cobertura y aciertos sobre el total | Agregados, por clase y variante | 3.7.7 y A2 | Hecho |
| Condiciones de prueba y privacidad de las imágenes | Sección nueva | 3.7.6, B5, C4 | Hecho |
| Chrome Web Store | El entregable es el envío, la evidencia y la atención de observaciones | A2, 4 y C5 | Hecho |
| Computadores y presupuesto | Los equipos ya eran de los estudiantes; tres columnas; imprevistos solo sobre desembolsos | 5, Tabla 3, E1 a E5 | Hecho |
| Tabla B4 | Duplicado corregido y cifras comparadas con los artículos | B4 | Hecho |
| Correcciones de estilo y uniformidad | Apartado 4 del concepto; "iteración", "s. f." y porcentajes uniformes | Todo el documento | Hecho |

## Presupuesto

| | Antes (COP) | Ahora (COP) |
|---|---|---|
| Desembolsos | 8.718.599 | 17.437 |
| Aportes en especie | 7.811.616 | 10.200.000 |
| Costo de oportunidad | no se separaba | 4.811.616 |
| Total | 16.530.215 | 15.029.053 |

## Verificación de la tabla B4

| Estudio | Resultado |
|---|---|
| Aljofey et al., Sahingoz et al., Cao et al., Wang et al. | Coinciden con el PDF del artículo |
| Ji et al. | Coincide con el PDF publicado en USENIX Security 2025 |
| Yoon et al. | La exactitud de 0,9884 aparece en el artículo, que da varios valores de F1: 0,9927 en su mejor configuración, 0,9718 en la ablación y 0,9709 en validación cruzada. Se agregó el último. También se nombraron las redes convolucionales de grafos (GCN), que faltaban |
| Saha Roy y Nilizadeh | Corregido según la versión citada, NDSS 2026, que se basa en el contenido y no en la URL. La versión de arXiv de abril de 2025 describía un ensamble de URL y código fuente. Se ajustaron la memoria (51 a 308 MB) y el tiempo (0,59 a 0,81 s) a los equipos de usuario; los valores de 28 MB y 0,44 s eran del equipo experimental, sin la extensión |
| Mohammad et al. | Corregido: las explicaciones para analistas son de otro sistema que el artículo cita. Se agregó el F1 de 0,977 |
| APWG, primer y segundo trimestre de 2026 | Coinciden 971.181 (13,8 %) y 1.069.681 (10,1 %). El informe habla de ataques, así que se unificó ese término |
| Montañez et al. | Coinciden las definiciones y la cita de Kumaraguru et al. |

## Otros cambios

- Tabla A5 con los ajustes de la decisión 006.
- Figura 1: "Jaccard sobre secuencias de etiquetas" en lugar de "rutas de etiquetas". No aparece en el control de cambios por ser una imagen.
- Los números de página del índice pueden variar en Word. Se actualizan con Ctrl + E y F9.
