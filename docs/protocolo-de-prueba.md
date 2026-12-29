# Protocolo de prueba

- Estado: borrador para revisión cruzada (KAN-16)
- Fecha: 2026-12-28
- Fuentes, en orden: concepto del jurado (apartados 2.7, 3.2 y 3.3), sección 3.7 del anteproyecto, docs/decisiones/

Los puntos marcados **[P]** son propuestas del equipo que las fuentes no definen y que falta aprobar.

## 1. Tipo de evaluación

Se realiza una evaluación comparativa controlada, de carácter exploratorio. Compara el desempeño de cada señal por separado y del sistema integrado sobre las mismas páginas. Scrumban organiza el desarrollo y no forma parte de este diseño.

No se presupone que el sistema integrado supere a cada señal. La prueba mide la robustez ante variantes de diez páginas de referencia. No demuestra capacidad frente a marcas nuevas ni campañas de phishing reales.

## 2. Unidad de análisis y etiqueta

- **Unidad de análisis:** cada carga de página evaluada.
- **Etiqueta verdadera:** se asigna por construcción, antes de ejecutar. Es `clon` si la página fue generada por el equipo a partir de una referencia y se sirve desde un nombre de host de prueba. Es `legitima` si es la copia local, sin modificar, de una página pública real.
- La etiqueta se guarda en el listado del conjunto. La extensión nunca la recibe.

## 3. Composición de los conjuntos

| Conjunto | Clones | Páginas legítimas |
|---|---|---|
| Calibración | 40 clones en total: 4 por cada uno de los 10 sitios | 20 en total: 10 de los dominios oficiales y 10 de otros sitios |
| Prueba final | 80 clones en total: 8 por cada uno de los 10 sitios | 40 en total: 10 de los dominios oficiales, 20 de otros sitios del mismo sector y 10 de otros sectores |

Reglas de selección:

- Todos los clones salen de la página de referencia capturada para el repositorio.
- Las páginas legítimas de los dominios oficiales son distintas de la referencia y distintas entre conjuntos. Por eso cada sitio necesita tres páginas públicas (KAN-17).
- Ninguna página legítima se repite entre conjuntos.
- Los parámetros de las transformaciones de la prueba final son distintos de los de calibración.

### Variantes de los clones

| Variante | URL | Estructura | Visual | Calibración | Prueba final |
|---|---|---|---|---|---|
| Fiel (control positivo) | | | | Sí | Sí |
| U | x | | | Sí | Sí |
| E | | x | | Sí | Sí |
| V | | | x | Sí | Sí |
| UE | x | x | | | Sí |
| UV | x | | x | | Sí |
| EV | | x | x | | Sí |
| UEV | x | x | x | | Sí |

Las condiciones manipuladas son las de la Tabla 2 del anteproyecto. El clon fiel conserva aspecto y estructura y usa un host que imita la marca. Es un control positivo y no una página real de phishing.

El clon fiel de calibración solo mide la variación entre ejecuciones y no fija umbrales. Los diez de la prueba final se reportan aparte.

## 4. Entorno y condiciones

- Todas las páginas se sirven desde el servidor local HTTPS con certificados de mkcert, sin tráfico a los sitios reales.
- Los clones y las páginas legítimas de otros sitios usan nombres `.test`. Las de dominios oficiales conservan su nombre real mediante reglas de resolución del navegador de pruebas.
- Ninguna regla usa el sufijo `.test`. Cada nombre de prueba se evalúa también con `.com.co` y `.co`; si el nivel cambia, se registra como defecto.
- Ventana de 1366 × 768 y zoom del 100 %.
- En cada corrida se registran resolución, zoom, densidad de píxeles, versión del navegador, equipo, versión de parámetros y versión del repositorio.

## 5. Procedimiento

1. **Preparar.** Generar los clones con scripts versionados y guardar las copias de las páginas legítimas con su fecha.
2. **Medir la variación.** Cargar cada clon fiel de calibración 5 veces **[P]** y fijar las tolerancias de cada señal.
3. **Verificar las variantes.** Comparar cada variante con el clon fiel y anotar qué señales cambiaron de verdad, sin cambiar la etiqueta asignada.
4. **Calibrar.** Fijar umbrales y márgenes solo con las 30 variantes no fieles y las 20 páginas legítimas de calibración.
5. **Congelar.** Registrar la versión de parámetros en un commit. Desde aquí no se modifican, tampoco al corregir defectos.
6. **Ejecutar la prueba final.** Una carga por caso **[P]**, en orden aleatorio con semilla registrada **[P]**.
7. **Calcular.** Obtener las métricas con scripts a partir del registro de cada caso.

Si una carga falla por el entorno, por ejemplo el servidor no responde, se repite y se anota **[P]**. Un fallo de la extensión no se repite: cuenta con el resultado que haya dado.

## 6. Configuraciones que se comparan

| Configuración | Descripción |
|---|---|
| A | Cada señal sola, con su propio umbral y sin verificar el dominio oficial |
| B | Cada señal con la verificación del dominio oficial |
| C | Sistema integrado |

En la señal de URL, A y B coinciden, porque la verificación del dominio ya forma parte de ella.

## 7. Resultados y métricas

Se considera alerta un nivel medio o alto. VP: clon con alerta. FN: clon con nivel bajo. FP: página legítima con alerta. VN: página legítima con nivel bajo. No concluyente es una abstención y no entra en esas cuatro celdas.

| Métrica | Cálculo | Denominador |
|---|---|---|
| Precisión | VP / (VP + FP) | Alertas |
| Sensibilidad | VP / (VP + FN) | Clones concluyentes |
| F1 | 2VP / (2VP + FP + FN) | |
| Tasa de falsos positivos | FP / (FP + VN) | Legítimas concluyentes |
| Tasa de falsos negativos | FN / (FN + VP) | Clones concluyentes |
| Cobertura | Casos concluyentes / casos | Por clase, variante y subgrupo |
| Aciertos sobre el total | (VP + VN) / todos los casos | Incluye no concluyentes |
| Asociación correcta | Clones con alerta y referencia correcta / clones con alerta | Clones con alerta |
| Tiempo de respuesta | Mediana y percentil 95, máximo 5 s | Todos los casos |

Reglas de reporte:

- Cada métrica se presenta con su numerador y su denominador. Si el denominador es cero, se reporta como no definida.
- La tabla principal usa 70 clones (las siete variantes no fieles) y 40 páginas legítimas. Los 10 clones fieles van en una tabla aparte **[P]**, porque el anteproyecto pide reportarlos por separado sin decir si entran en el total.
- Los no concluyentes se desglosan por clase y variante, y por motivo.
- Las páginas legítimas se reportan en tres subgrupos: dominio oficial, mismo sector y otros sectores **[P]**. En los dos últimos lo esperado es no concluyente, porque no se parecen a ninguna referencia. Así una cobertura baja se explica y no queda oculta (decisión 003).
- Las similitudes visuales se interpretan como composición y paleta de la zona visible, no como reconocimiento de logotipos.

## 8. Tamaño de la muestra

El tamaño corresponde a una evaluación exploratoria: cubre las ocho combinaciones de tres modificaciones en diez sitios. Los casos no son independientes, porque las variantes de un sitio comparten página base. No se harán inferencias sobre la población de sitios fraudulentos.

## 9. Privacidad y seguridad

- Los clones no se publican, no apuntan a destinos reales y no llevan datos reales.
- Las capturas se procesan en memoria. Si una evidencia necesita una imagen, usa datos ficticios o depurados.
- El registro de cada caso no guarda capturas, contenido de la página ni valores de formularios.
- No se prueban usuarios. No se harán afirmaciones sobre mejora de la detección humana ni reducción del fraude.

## 10. Pendiente

| Punto | Tarea |
|---|---|
| Tres URL por sitio | KAN-17 |
| Rasgos de la firma DOM | KAN-20, decisión 002 |
| Definición de bajo, medio, alto y no concluyente | KAN-25, decisión 003 |
| Formato del registro de cada caso | KAN-26 |
| Permisos de la versión de pruebas | decisión 005 |
