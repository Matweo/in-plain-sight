# In Plain Sight

Extensión para Google Chrome que, cuando el usuario lo pide, compara la página abierta con diez sitios legítimos de referencia y le dice si parece un clon, de cuál sitio y por qué. Todo el análisis ocurre en el equipo del usuario, sin servidores, sin servicios externos y sin modelos de aprendizaje automático entrenados.

Proyecto de grado de Cristian Mateo Chaves Ramírez y Jimmy Alejandro Villarraga Gutiérrez, Ingeniería de Sistemas y Computación, Universidad Antonio Nariño (Bogotá). Director: Ing. Lucano Alberto Tafur Sequera.

## Qué analiza

| Señal | Qué compara | Métrica |
|---|---|---|
| URL | Dominio registrable, subdominio y sufijo frente a los dominios oficiales | Distancia de edición sobre la etiqueta principal |
| Estructura DOM | Rasgos estructurales de la página frente a la firma de cada referencia | Similitud de Jaccard |
| Apariencia visual | Captura de la zona visible normalizada a 1366 × 768 y zoom del 100 % | pHash de 64 bits e histograma de color de 64 grupos |

El resultado es un nivel de riesgo (bajo, medio, alto o no concluyente), la referencia candidata y los indicios que lo sustentan. El resultado no certifica la seguridad de un sitio.

## Estructura

```
extension/   Extensión Manifest V3 (JavaScript, esbuild, Vitest)
bench/       Banco de pruebas: servidor local, clones, páginas legítimas y métricas (Python, Playwright)
data/        Repositorio de referencias (JSON)
docs/        Estado, bitácora, convenciones y decisiones del proyecto
```

## Cómo ejecutar la extensión

```bash
cd extension
npm install
npm run build      # genera extension/dist
npm test           # pruebas unitarias
```

En Chrome: `chrome://extensions`, activar el modo de desarrollador, "Cargar descomprimida" y elegir `extension/dist`.

## Cómo trabajamos

Antes de empezar, leer [docs/ESTADO.md](docs/ESTADO.md) y la última entrada de [docs/BITACORA.md](docs/BITACORA.md). Las tareas viven en Jira (proyecto KAN) y las reglas de ramas, commits y PR están en [docs/CONVENCIONES.md](docs/CONVENCIONES.md).
