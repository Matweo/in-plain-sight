# Bitácora

La entrada más reciente va arriba. Plantilla en docs/CONVENCIONES.md.

## 2026-12-30 · Cristian (con Claude)
- Hecho: KAN-51 correcciones del jurado en el anteproyecto, con control de cambios y versión limpia en docs/documento/. Qué se hizo con cada observación: docs/correcciones-jurado.md.
- Hecho: presupuesto rehecho. Los portátiles ya eran de los integrantes, así que pasan a aporte en especie.
- Decisiones: ninguna cerrada. El documento usa las propuestas 001, 002, 003, 005 y 006; si alguna cambia, hay que ajustarlo.
- Pendiente: Cristian lee el documento; el director confirma el título; los PDF de los artículos se guardan solo en local (docs/Referencias/, fuera de git) porque tienen derechos de autor. KAN-18, KAN-19 y KAN-20 siguen por empezar.
- Bloqueos: ninguno.

## 2026-12-28 · Cristian (con Claude), segunda sesión
- Hecho: KAN-17 los diez sitios verificados con tres páginas públicas cada uno (docs/sitios-de-referencia.md, en revisión). Ninguno se reemplaza.
- Hecho: dominios oficiales corregidos. El ingreso de Banco de Bogotá está en bancodebogota.co y el de BBVA en bbvanet.com.co.
- Decisiones: Cristian fijó el 28 de diciembre de 2026 como inicio de la iteración 1. La 006 (ajustes a la tabla A5) queda como propuesta.
- Pendiente: Jimmy considera en KAN-20 que BBVA usa shadow DOM. Definir en la decisión 004 qué hacer con avisos de cookies y ventanas informativas al capturar.
- Bloqueos: ninguno. KAN-14, KAN-16 y KAN-17 esperan revisión; con ellas la columna Pruebas llega a su límite de 3.

## 2026-12-28 · Cristian (con Claude)
- Hecho: KAN-16 esquema JSON de las referencias, los diez sitios con dominio oficial y marcas, 18 pruebas nuevas y docs/protocolo-de-prueba.md (en revisión).
- Hecho: rama `desarrollo` para avanzar de forma asíncrona; regla en docs/CONVENCIONES.md. main no cambia.
- Decisiones: ninguna cerrada. El protocolo marca con [P] lo que falta aprobar entre los dos.
- Pendiente: la reunión del 26 de diciembre no se hizo y queda por reprogramar. Cristian sigue con KAN-17. Jimmy conserva KAN-18, KAN-19 y KAN-20; para KAN-19 ya están los dominios y marcas en data/referencias/sitios/.
- Bloqueos: ninguno para las tareas de Cristian. Los PR a main esperan revisión.

## 2026-12-25 · Cristian (con Claude), segunda sesión
- Hecho: KAN-14 borradores de docs/requisitos.md, docs/arquitectura.md y las decisiones 001 a 005 (PR de la rama docs/KAN-14-requisitos-arquitectura, en revisión).
- Hecho: KAN-14 pasa a En progreso con Cristian como responsable; comentarios en KAN-16, KAN-18, KAN-19, KAN-20, KAN-22, KAN-24, KAN-25 y KAN-27 con lo que les afecta.
- Decisiones: ninguna cerrada. 001 a 005 quedan como propuestas.
- Pendiente: reunión del 26 de diciembre para confirmar la fecha de inicio, revisar KAN-14 y asignar las decisiones 004 y 005. Jimmy aprueba el PR #1 y después el de KAN-14. Corregir el extractor que se compila vacío (KAN-22) y el estado no analizable (KAN-19).
- Bloqueos: ninguno.

## 2026-12-25 · Cristian (con Claude)
- Hecho: KAN-15 main protegida con la regla "Proteger main" (activa, sin excepciones): bloquea borrado y force push, exige PR con una aprobación que se descarta con commits nuevos, y exige los chequeos `extension` y `banco-de-pruebas` con la rama al día. Se pudo configurar porque la cuenta de Cristian ya tiene GitHub Pro por el Student Developer Pack.
- Hecho: KAN-15 app de Atlassian (GitHub for Jira) instalada en el repositorio.
- Hecho: KAN-15 pasa a Hecho. Las tareas KAN-1 a KAN-3 de ejemplo ya fueron borradas a mano.
- Decisiones: ninguna.
- Pendiente: Jimmy aprueba el PR #1; asignar KAN-14 o repartirla; fijar la fecha de inicio de la iteración 1; poner los límites del tablero a mano.
- Bloqueos: ninguno.

## 2026-12-15 · Cristian (con Claude), segunda sesión
- Hecho: KAN-15 estructura inicial subida a main (primer commit del repositorio vacío); la integración continua pasa.
- Hecho: Jimmy entró a Jira y a GitHub; sus 15 tareas (etiqueta resp-jimmy) quedaron asignadas a él.
- Decisiones: ninguna.
- Pendiente: proteger main e instalar GitHub for Jira (KAN-15); borrar las tareas de ejemplo KAN-1 a KAN-3 a mano, porque el conector no tiene permiso de eliminar; fijar los límites del tablero.
- Bloqueos: ninguno.

## 2026-12-15 · Cristian (con Claude)
- Hecho: Jira configurado en el proyecto KAN: 10 épicas (KAN-4 a KAN-13) y 38 tareas (KAN-14 a KAN-51) a partir del cronograma D1 y del concepto del jurado. Las tareas de la iteración 1 están en Por hacer.
- Hecho: KAN-15 estructura inicial del repositorio: extensión Manifest V3 que carga en Chrome, pruebas, integración continua, banco de pruebas vacío y documentos compartidos.
- Decisiones: el tablero es Kanban sin sprints; las iteraciones se marcan con etiquetas iteracion-1 a iteracion-6.
- Pendiente: invitar a Jimmy a Jira y a GitHub; proteger la rama main; fijar límites de trabajo en progreso en el tablero; confirmar la fecha de inicio de la iteración 1.
- Bloqueos: ninguno.
