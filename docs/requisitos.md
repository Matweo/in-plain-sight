# Requisitos de In Plain Sight

- Estado: borrador para revisión cruzada (KAN-14)
- Fecha: 2026-12-25
- Fuentes, en orden: concepto del jurado, anteproyecto (tablas A1, A3, C3, C4 y C7), docs/decisiones/

Se conservan los códigos RF-01 a RF-08 y RNF-01 a RNF-08 para no romper la trazabilidad de las tablas C5, C7 y C8 del anteproyecto. La columna "Ajuste" indica qué cambia frente al anteproyecto y de dónde sale: **[J]** concepto del jurado, **[A]** contradicción interna del anteproyecto, **[P]** propuesta del equipo que falta aprobar.

## Términos que usan los requisitos

| Término | Definición |
|---|---|
| Página no analizable | Página que el navegador no deja leer (páginas internas, Chrome Web Store) o cuya URL no es HTTP ni HTTPS. No recibe nivel. |
| No concluyente | Resultado de una página que sí se intentó analizar, pero cuya evidencia es insuficiente, ambigua o incompleta. Cuenta como abstención en la evaluación. |
| Señal | URL, estructura DOM o apariencia visual. Cada una se calcula por separado y puede estar disponible o ausente. |
| Referencia | Uno de los diez sitios del repositorio local. |

## Requisitos funcionales

### RF-01 Inicio del análisis

La extensión inicia el análisis de la pestaña activa solo cuando el usuario pulsa "Analizar esta página".

- Abrir la ventana emergente, navegar o cambiar de pestaña no inicia ningún análisis.
- Una página no analizable recibe el estado `no_analizable`, con el motivo y sin nivel.
- Mientras hay un análisis en curso se muestra el progreso y no se puede iniciar otro.
- Ajuste: **[A]** se separa "no analizable" de "no concluyente"; RF-01 y CF-03 piden no clasificar. **[P]** se incluyen las páginas HTTPS restringidas, como la Chrome Web Store.
- Iteraciones 1 y 3 · KAN-19, KAN-29 · CF-01, CF-02, CF-03

### RF-02 Características de la URL

El módulo de URL extrae dominio registrable, subdominios, sufijo público y etiqueta principal, y los indicadores: dirección IP, longitud, número de subdominios, guiones, punycode y marca fuera de su dominio oficial.

- HTTPS se registra solo como dato.
- El sufijo `.test` no participa en ninguna regla.
- Ante un dato que no se puede extraer, devuelve el motivo y la señal queda ausente.
- Ajuste: **[P]** se cierra la lista que el anteproyecto dejaba en "otros indicadores", con los que ya nombra la sección 3.7.3.
- Iteración 1 · KAN-19 · CF-04

### RF-03 Comparación de la URL

El módulo compara el dominio con los dominios oficiales del repositorio y devuelve coincidencia exacta, distancia de edición mínima y referencia más cercana.

- La coincidencia oficial se decide con el dominio registrable. La distancia, con la etiqueta principal sin el sufijo.
- El resultado no cambia si el mismo nombre se evalúa con `.test`, `.com.co` o `.co`.
- Se devuelven la distancia absoluta y la normalizada por la longitud de la etiqueta más larga.
- Ajuste: **[P]** distancia normalizada. Cinco de las diez etiquetas tienen 3 o 4 caracteres (`pse`, `fcm`, `bbva`, `dian`, `enel`), y en ellas una distancia de 1 o 2 puede darse con nombres sin relación.
- Iteración 2 · KAN-21 · CF-05

### RF-04 Características estructurales

El content script extrae de la página ya renderizada los rasgos de la firma DOM: rutas de etiquetas, formularios y tipo de destino, cantidad de campos de contraseña, enlaces vacíos y externos, y marcos incrustados.

- Lee la estructura de los formularios, nunca lo escrito en ellos: no accede a `value`, `checked`, `selectedIndex`, `FormData` ni a texto editable.
- El destino de un formulario se reduce a una categoría (mismo dominio, otro dominio, vacío). No se guarda la URL completa.
- La similitud con cada referencia es un índice de Jaccard entre 0 y 1. Una página comparada consigo misma da 1.
- Ajuste: **[J]** composición de la firma, marcos, enlaces y normalización quedan en la decisión 002 (KAN-20). La tabla A1 debe quedar igual a este requisito.
- Iteración 2 · KAN-20, KAN-22 · CF-07, CF-11

### RF-05 Comparación visual

El sistema captura la zona visible, la normaliza a 1366 × 768 y calcula un pHash de 64 bits y un histograma de color de 64 grupos.

- Similitud de composición = 1 − distancia de Hamming / 64. Similitud de color = intersección de histogramas.
- Una imagen comparada consigo misma da 1 en ambas medidas.
- Si la captura falla, o la pestaña cambia, navega o se cierra, la señal queda ausente y el resultado es no concluyente.
- Las similitudes describen composición y paleta de la zona visible. No identifican logotipos ni regiones.
- Ajuste: **[J]** alcance de la métrica acotado a ventana, zoom y condiciones de captura (decisión 004). El entorno donde se procesa la imagen depende de la decisión 001 (KAN-18).
- Iteración 3 · KAN-27 · CF-06

### RF-06 Integración de resultados

El módulo de decisión combina las señales con reglas documentadas y asigna bajo, medio, alto o no concluyente.

- Devuelve el puntaje de cada señal, las señales ausentes, el nivel y las versiones de parámetros y de repositorio.
- La misma entrada produce siempre la misma salida.
- Una semejanza alta no basta por sí sola para señalar una suplantación: se cruza con la verificación del dominio oficial.
- Ajuste: **[J]** la definición operativa de cada nivel y las condiciones exactas de no concluyente quedan en la decisión 003 (KAN-25), antes de calibrar.
- Iteración 4 · KAN-25, KAN-31 · CF-07

### RF-07 Asociación con la referencia

El sistema muestra una referencia candidata solo cuando se cumple la regla de asociación.

- Sin referencia parecida, con empate o con información insuficiente, el resultado es no concluyente y se explica la razón.
- La coincidencia con una referencia no confirma la autenticidad del sitio.
- Ajuste: **[J]** regla y margen de empate en la decisión 003. Una página que no alcanza el umbral con ninguna referencia no se clasifica como legítima.
- Iteración 4 · KAN-25, KAN-31 · CF-08, CF-09

### RF-08 Presentación de resultados

La ventana emergente muestra nivel, referencia candidata, indicios por señal, señales ausentes y recomendaciones generales, en lenguaje sencillo.

- Todo resultado indica que no certifica la seguridad del sitio.
- El nivel bajo se acompaña siempre de la aclaración de que no significa que el sitio sea legítimo o seguro.
- El resultado vive mientras la ventana está abierta. No hay historial.
- Ajuste: **[J]** aclaración sobre el nivel bajo. **[P]** sin historial, porque guardarlo exigiría otro permiso y conservaría datos de navegación.
- Iteraciones 3 y 4 · KAN-29, KAN-34 · CF-05, CF-10

## Requisitos no funcionales

### RNF-01 Sin modelos entrenados

Solo se usan métricas y reglas documentadas. Los únicos valores que se ajustan son umbrales y márgenes, con el conjunto de calibración, y se congelan con su versión.

- Ajuste: **[P]** todo parámetro que no sea umbral ni margen, como el tamaño de los shingles, se fija en su decisión antes de calibrar.
- Iteración 4 · KAN-31, KAN-33

### RNF-02 Ejecución local

Todo el análisis corre dentro de la extensión, con código y datos empaquetados.

- Durante un análisis, el registro de red de la extensión no muestra ninguna solicitud.
- Ajuste: **[P]** el criterio pasa de "sin solicitudes a servicios de análisis" a "sin solicitudes", que es más fácil de comprobar.
- Transversal · verificación en KAN-39

### RNF-03 Tiempo de respuesta

El tiempo entre pulsar el botón y ver el resultado no supera 5 s en el equipo de pruebas documentado. Se reportan mediana y percentil 95.

- Si se excede, el resultado es no concluyente por tiempo.
- Ajuste: **[P]** el corte se aplica en el service worker y el reloj empieza con la pulsación, para que el límite cubra todo el recorrido.
- Iteraciones 3 y 5 · KAN-30, KAN-39 · CF-12

### RNF-04 Uso de recursos

Sin una solicitud del usuario no se ejecuta ningún análisis ni queda un proceso permanente. El consumo máximo de memoria se mide en una muestra de casos y se reporta.

- Iteración 5 · KAN-39 · CF-02

### RNF-05 Privacidad y permisos

La versión distribuida declara solo `activeTab` y `scripting`, y no transmite ni conserva la URL, los rasgos ni la captura.

- La captura existe solo en memoria: se reduce a pHash e histograma y se descarta, también cuando hay error o se agota el tiempo.
- La captura puede contener lo que se ve en pantalla, incluido lo escrito en un campo visible. Por eso nunca se muestra, se registra ni se incluye en la salida.
- Las evidencias de prueba usan datos ficticios o depurados.
- `offscreen` solo se agrega si la decisión 001 lo exige. En ese caso cambian a la vez el manifiesto, este requisito, la arquitectura y `manifiesto.test.js`.
- Ajuste: **[J]** permisos alineados con la arquitectura y tratamiento de las imágenes. **[P]** la versión de pruebas usa un manifiesto aparte (decisión 005).
- Iteraciones 1, 3 y 5 · KAN-18, KAN-27, KAN-35, KAN-39 · CF-11

### RNF-06 Repositorio extensible

Agregar una referencia solo exige agregar sus datos y volver a compilar. No cambia el código de los módulos.

- Las firmas se generan con el mismo código que usa la extensión.
- Ajuste: **[P]** segunda condición, para que la referencia y la página analizada se midan igual.
- Iteraciones 1 a 4 · KAN-16, KAN-24, KAN-28

### RNF-07 Mantenibilidad

Todo cambio entra a main por PR con la aprobación del otro integrante y con la integración continua en verde. Los módulos de análisis son funciones puras con pruebas unitarias.

- Transversal · KAN-48

### RNF-08 Reproducibilidad de la evaluación

Las métricas se calculan con scripts versionados a partir del registro de cada caso.

- Cada registro incluye sitio, variante, etiqueta verdadera, resultado, referencia asociada, tiempo, versiones de parámetros y repositorio, y condiciones: resolución, zoom, densidad de píxeles, versión del navegador y equipo.
- Cada métrica lleva su denominador. Se reportan cobertura y no concluyentes por clase y variante, y aciertos sobre el total de casos.
- Ajuste: **[J]** condiciones, denominadores, cobertura y aciertos sobre el total.
- Iteraciones 2 y 5 · KAN-26, KAN-38, KAN-43

## Casos funcionales que conviene agregar a la tabla C7

| ID | Requisito | Condición | Resultado esperado |
|---|---|---|---|
| CF-13 | RF-01 | Página HTTPS donde Chrome no permite inyectar scripts (Chrome Web Store) | Estado no analizable, sin nivel |
| CF-14 | RF-05 | Zoom distinto del 100 % o ventana con otra proporción | El comportamiento que fije la decisión 004 |

## Dependencias con decisiones abiertas

| Decisión | Tarea | Requisitos que no se pueden cerrar sin ella |
|---|---|---|
| 001 Imágenes sin offscreen | KAN-18 (Jimmy) | RNF-05 (lista de permisos) y RF-05 (entorno de ejecución) |
| 002 Firma DOM y Jaccard | KAN-20 (Jimmy) | RF-04 (rasgos y similitud), RNF-06 (formato de la firma) |
| 003 Reglas de decisión | KAN-25 (Jimmy) | RF-06, RF-07, texto de los niveles en RF-08 |
| 004 Condiciones de captura | por asignar | RF-05, CF-14, RNF-08 |
| 005 Versión de pruebas | por asignar | RNF-05 y RNF-08 (cómo se automatiza la captura) |
