# Repositorio de referencias

Paquete JSON con los diez sitios de referencia: dominios oficiales, página pública, fecha de captura, criterio de selección, versión y firmas (DOM y visual). Las firmas se construyen en KAN-24 y KAN-28.

No contiene contraseñas, sesiones ni datos personales.

| N.º | Sitio | Dominio oficial | Página pública | Tipo |
|---|---|---|---|---|
| 1 | Bancolombia | bancolombia.com | Ingreso a la Sucursal Virtual Personas | Banca en línea |
| 2 | Davivienda | davivienda.com | Ingreso a la banca en línea para personas | Banca en línea |
| 3 | Banco de Bogotá | bancodebogota.com, bancodebogota.co, bancodebogota.com.co | Ingreso a la Banca Virtual | Banca en línea |
| 4 | BBVA Colombia | bbva.com.co, bbvanet.com.co | Ingreso a la banca en línea para personas | Banca en línea |
| 5 | Banco Falabella | bancofalabella.com.co | Ingreso a la banca en línea | Banca en línea |
| 6 | PSE (ACH Colombia) | pse.com.co | Registro de usuario en PSE | Pagos en línea |
| 7 | DIAN | dian.gov.co | Ingreso a los servicios en línea | Trámite tributario |
| 8 | SIMIT (FCM) | fcm.org.co | Consulta de multas de tránsito | Trámite de tránsito |
| 9 | Prosperidad Social | prosperidadsocial.gov.co | Consulta de Renta Ciudadana | Consulta de subsidios |
| 10 | Enel Colombia | enel.com.co | Ingreso a la zona privada | Pago de servicios públicos |

## Archivos

| Archivo | Contenido |
|---|---|
| `esquema.json` | Esquema JSON de un sitio (KAN-16) |
| `repositorio.json` | Versión del repositorio y del esquema |
| `sitios/<id>.json` | Un archivo por sitio |

Los diez sitios tienen dominios oficiales, marcas y página de referencia verificada (docs/sitios-de-referencia.md). `captura` y `firmas` quedan en `null` hasta KAN-24 y KAN-28.

## Agregar o cambiar una referencia

1. Crear o editar `sitios/<id>.json` siguiendo el esquema.
2. Subir `versionRepositorio` en `repositorio.json`.
3. Ejecutar `npm test` en `extension/`, que valida todos los archivos.

No hace falta cambiar el código de los módulos (RNF-06). La versión distribuida de la extensión solo incluirá dominios, marcas y firmas; el resto de campos se queda en el paquete de evaluación (tabla A2 del anteproyecto).
