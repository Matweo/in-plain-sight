# Arquitectura local

- Estado: borrador para revisión cruzada (KAN-14)
- Fecha: 2026-12-25
- Base: sección 2.1.4 y Figura 1 del anteproyecto

La extensión corre completa dentro de Google Chrome, sin servidor ni servicios externos. La arquitectura conserva los componentes de la Figura 1 y agrega una regla: lo que toca Chrome queda separado de lo que calcula. Así cada señal se prueba sola y las decisiones 001 y 002 cambian pocas piezas.

## Componentes y flujo

```mermaid
flowchart TB
  U([Usuario]) -->|1. pulsa Analizar| P[popup]
  P -->|2. solicitud| O

  subgraph SW[Service worker]
    O[orquestador]
    C[captura]
    I["imagen<br/>decisión 001"]
    subgraph AN[analysis: funciones puras]
      AU[url]
      AD["dom<br/>decisión 002"]
      AV[visual]
      DE["decision<br/>decisión 003"]
    end
    R[(referencias y parámetros)]
  end

  subgraph T[Pestaña activa]
    X["extractor-dom<br/>decisión 002"]
    Z[zona visible]
  end

  O -->|3. inyecta| X
  X -->|4. rasgos DOM| AD
  O --> C
  C -->|5. captura| Z
  O --> AU
  C --> I --> AV
  R -.-> AU & AD & AV & DE
  AU & AD & AV --> DE
  DE --> O
  O -->|6. resultado| P

  classDef abierta stroke-dasharray:5 4,stroke-width:2px
  class I,AD,X,DE abierta
```

Los bloques con borde punteado dependen de una decisión abierta.

## Módulos

| Archivo en `extension/src/` | Responsabilidad | Entrada | Salida | Usa Chrome | Tarea |
|---|---|---|---|---|---|
| `popup/popup.js` | Inicia el análisis y muestra progreso y resultado | Acción del usuario, Resultado | Solicitud | Sí | KAN-29, KAN-34 |
| `background/service-worker.js` | Recibe el mensaje y llama al orquestador | Solicitud | Resultado | Sí | KAN-19 |
| `background/orquestador.js` | Valida la página, ordena los pasos, aplica el límite de 5 s y descarta los datos | Pestaña | Resultado | Por dependencias | KAN-19, KAN-23, KAN-30 |
| `background/captura.js` | Captura la zona visible y comprueba que la pestaña no cambió | Pestaña y ventana | Imagen codificada o motivo | Sí | KAN-27 |
| `background/imagen.js` | Decodifica y normaliza a 1366 × 768 | Imagen codificada | Píxeles RGBA | No, usa API web | KAN-18, KAN-27 |
| `content/extractor-dom.js` | Recorre el DOM y devuelve rasgos, sin valores de campos | Documento | Rasgos DOM | Se inyecta | KAN-20, KAN-22 |
| `analysis/url.js` | Componentes, indicadores y comparación de la URL | URL y dominios | Señal URL | No | KAN-19, KAN-21 |
| `analysis/dom.js` | Jaccard contra cada referencia | Rasgos y firmas | Señal DOM | No | KAN-22 |
| `analysis/visual.js` | pHash, histograma y similitudes | Píxeles y huellas | Señal visual | No | KAN-27 |
| `analysis/decision.js` | Nivel, asociación e indicios | Tres señales y parámetros | Decisión | No | KAN-25, KAN-31 |
| `referencias/repositorio.js` | Carga y valida el JSON empaquetado | `data/referencias/sitios/*.json` | Referencias | No | KAN-16, KAN-24 |
| `shared/mensajes.js` | Tipos de mensaje, estados y niveles | | | No | KAN-14 |

## Contratos

Cada señal devuelve la misma forma, para poder evaluarla sola o integrada:

```js
{
  disponible: true,
  motivo: null,            // código si disponible es false
  similitudes: { bancolombia: 0.0 /* una por referencia */ },
  indicadores: []          // indicios que activó esta señal
}
```

El resultado que recibe la ventana emergente:

```js
{
  estado: 'analizada',     // o 'no_analizable'
  nivel: 'no_concluyente', // null si estado es 'no_analizable'
  motivo: 'sin_referencia_parecida',
  referencia: null,
  senales: { url: {}, dom: {}, visual: {} },
  ausentes: [],
  indicios: [],
  versiones: { parametros: '0', repositorio: '0' },
  duracionMs: 0
}
```

Ni la URL completa, ni los rasgos, ni la captura forman parte del resultado.

## Secuencia del análisis

1. El usuario abre la ventana emergente, lo que activa `activeTab`, y pulsa el botón.
2. El orquestador toma la pestaña activa y valida su URL. Si no es analizable, responde sin nivel y termina.
3. Calcula la señal de URL.
4. Inyecta el extractor con `chrome.scripting.executeScript` y recibe los rasgos. Si la inyección se rechaza por página restringida, responde `no_analizable`.
5. Captura la zona visible, comprueba que la pestaña y su URL siguen iguales, normaliza la imagen y calcula la señal visual.
6. El módulo de decisión combina las señales y el orquestador responde.
7. Los píxeles y los rasgos se descartan, también con error o tiempo agotado.

## Reglas de diseño

1. Los módulos de `analysis/` no llaman a `chrome.*`, al DOM ni a la red.
2. La extensión y el banco de pruebas usan el mismo código para generar firmas y para analizar. Una huella calculada con otra biblioteca no sería comparable.
3. No hay almacenamiento. El manifiesto no pide `storage`.
4. Las referencias y los parámetros son datos, no código. Cada uno lleva su versión.
5. Ninguna regla usa el sufijo `.test`.

## Qué depende de KAN-18 y de KAN-20

| Pieza | KAN-18 (decisión 001) | KAN-20 (decisión 002) |
|---|---|---|
| `manifest.json` y `manifiesto.test.js` | Sí, si entra `offscreen` | No |
| `background/imagen.js` | Sí. Con offscreen, este archivo envía la imagen al documento y recibe los píxeles | No |
| `content/extractor-dom.js` | No | Sí, qué rasgos extrae |
| `analysis/dom.js` | No | Sí, qué conjunto compara |
| Esquema de firmas en `data/referencias/` (KAN-16) | No | Sí, el campo de la firma DOM |
| `analysis/visual.js` | No, recibe píxeles en ambos casos | No |
| Orquestador, popup, URL y decisión | No | No |

KAN-19 puede empezar sin esperar ninguna de las dos. Su indicador "marca fuera de su dominio" sí necesita la lista de dominios oficiales, que sale del esquema de KAN-16.

## Cambios pendientes en el código base

1. **El extractor se compila vacío.** `npm run build` genera `dist/content/extractor-dom.js` sin contenido útil: esbuild envuelve el archivo en una función y descarta el valor devuelto, así que `executeScript` recibiría `undefined`. Se corrige exportando `extraer()` y compilando con `globalName: '__ips'` y `footer: { js: '__ips.extraer();' }`. Se probó en una copia y devuelve el objeto. Corresponde a KAN-22.
2. **Las páginas internas devuelven `no_concluyente`.** `service-worker.js` debe devolver `estado: 'no_analizable'` sin nivel (RF-01, CF-03). Corresponde a KAN-19.
3. **`esUrlAnalizable` acepta la Chrome Web Store**, donde Chrome no permite inyectar scripts. El rechazo de la inyección debe traducirse a `no_analizable`. Corresponde a KAN-22.
