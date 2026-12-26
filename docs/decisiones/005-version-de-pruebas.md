# 005 · Permisos de la versión de pruebas

- Estado: propuesta
- Fecha: 2026-12-25
- Autor: borrador de KAN-14
- Tarea de Jira: por asignar (afecta a KAN-24, KAN-26 y KAN-38)

## Contexto

La sección 3.7.3 del anteproyecto dice que las pruebas automatizadas usan una versión no publicada con acceso a los nombres de host del entorno local, porque `activeTab` exige una acción del usuario. Según la documentación de Chrome, `tabs.captureVisibleTab` requiere `activeTab` o `<all_urls>`, de modo que el acceso a esos hosts no bastaría para capturar.
Fuente: https://developer.chrome.com/docs/extensions/reference/api/tabs

## Opciones

1. Manifiesto de pruebas con `<all_urls>` en `host_permissions`, solo para el banco local y nunca distribuido.
2. Capturar con Playwright en lugar de la extensión: mide un recorrido distinto del que usa el producto.
3. Activar la extensión a mano en cada caso: poco viable para los 180 casos de calibración y prueba final.

## Decisión

Pendiente. Se propone la opción 1, con una comprobación corta al montar el servidor local (KAN-24).

## Consecuencias

- `manifest.json` no cambia y RNF-05 sigue aplicando a la versión distribuida.
- El manifiesto de pruebas se genera aparte, y una prueba verifica que el paquete publicado solo lleva los permisos aprobados.
- La sección 3.7.3 del documento se ajusta en KAN-51.
- El flujo con `activeTab` se sigue revisando a mano en los casos funcionales.
