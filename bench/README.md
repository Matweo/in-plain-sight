# Banco de pruebas

Entorno controlado para evaluar la extensión. Nada de esto se publica ni forma parte de la extensión.

| Carpeta | Contenido | Tarea |
|---|---|---|
| servidor/ | Servidor local HTTPS con certificados de mkcert y reglas de resolución del navegador de pruebas | KAN-24 |
| clones/ | Clones controlados bajo dominios .test, generados por scripts a partir de la página de referencia | KAN-32, KAN-36, KAN-49 |
| legitimas/ | Copias locales de páginas legítimas con su fecha de captura | KAN-32, KAN-36 |
| scripts/ | Automatización con Playwright y cálculo de métricas con pandas y scikit-learn | KAN-26, KAN-38 |
| resultados/ | Registros de cada corrida (no se suben al repositorio) | KAN-38 |

## Composición de los conjuntos

| Conjunto | Clones | Páginas legítimas |
|---|---|---|
| Calibración | 40 en total: 4 por cada uno de los 10 sitios (clon fiel y una variante con un solo cambio de URL, de estructura y de apariencia) | 20: 10 de los dominios oficiales, distintas de la referencia, y 10 de otros sitios |
| Prueba final | 80 en total: 8 por cada uno de los 10 sitios (todas las combinaciones de los tres cambios), con parámetros nuevos | 40: 10 de los dominios oficiales, distintas de las usadas antes; 20 de otros sitios del mismo sector y 10 de otros sectores |

## Reglas

- Los clones solo se sirven en local, no apuntan a destinos reales y nunca llevan datos reales.
- Las páginas legítimas no se repiten entre conjuntos.
- Los umbrales se fijan solo con la calibración y se congelan antes de la prueba final.
- Cada corrida registra resolución, zoom, densidad de píxeles, versión de Chrome y equipo.

## Instalación

```bash
cd bench
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
playwright install chromium
```
