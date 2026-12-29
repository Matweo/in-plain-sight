# 006 · Ajustes a los sitios y páginas de la tabla A5

- Estado: propuesta
- Fecha: 2026-12-28
- Autor: Cristian (con Claude)
- Tarea de Jira: KAN-17

## Contexto

La verificación de los diez sitios (docs/sitios-de-referencia.md) encontró páginas de ingreso en dominios que la tabla A5 no incluye, y dos páginas que no se pueden usar como referencia.

| Sitio | Qué dice A5 | Qué se encontró |
|---|---|---|
| Banco de Bogotá | Dominio bancodebogota.com | El sitio oficial enlaza su Banca Virtual en bancodebogota.co y otros servicios en bancodebogota.com.co |
| BBVA Colombia | Dominio bbva.com.co | El botón "Acceso" del sitio oficial lleva a bbvanet.com.co |
| PSE | Página de pago y selección de banco | No se encontró una versión pública; la selección de banco hace parte de un pago iniciado en un comercio |
| Enel Colombia | Pago de la factura en línea | La página de pago solo informa y dirige a la zona privada; no tiene formulario |
| Banco Falabella | Ingreso a la banca en línea | El ingreso es un panel dentro de la página de inicio, sin dirección propia |

## Opciones

1. Mantener los diez sitios, admitir varios dominios oficiales por sitio y cambiar la página de referencia de PSE y Enel.
2. Reemplazar los sitios afectados por otros del mismo sector.

## Decisión

Se propone la opción 1. Los sitios cumplen los criterios de A5 y la nota de esa tabla permite documentar cambios. Con un solo dominio, el ingreso real de Banco de Bogotá y el de BBVA se tratarían como ajenos a la marca.

- PSE: la referencia pasa a ser la página de registro de usuario.
- Enel: la referencia pasa a ser el ingreso a la zona privada.
- Falabella: la referencia es la página de inicio con el panel de ingreso abierto. La captura debe abrirlo siempre igual.

## Consecuencias

- `dominiosOficiales` admite varios valores. La coincidencia oficial y la distancia mínima se calculan contra todos (RF-03).
- La tabla A5 del documento se actualiza en KAN-51.
- Solo se agregan dominios enlazados desde el sitio oficial de cada entidad.
