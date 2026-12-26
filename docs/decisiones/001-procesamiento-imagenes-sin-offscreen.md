# 001 · Procesamiento de imágenes sin documento offscreen

- Estado: propuesta (la cierra Jimmy con la prueba de KAN-18)
- Fecha: 2026-12-25
- Autor: borrador de KAN-14
- Tarea de Jira: KAN-18

## Contexto

El anteproyecto contempla procesar la captura en el service worker o en un documento offscreen, pero RNF-05 solo permite `activeTab` y `scripting`. El jurado pidió resolverlo (apartado 3.3): declarar el permiso `offscreen`, o describir y probar una implementación con API de workers.

## Opciones

1. **Todo en el service worker** con `createImageBitmap` y `OffscreenCanvas`. No cambia los permisos. Falta comprobarlo con una captura real.
2. **Documento offscreen.** Da acceso al DOM, pero agrega un permiso y otro contexto que coordinar.

## Decisión

Pendiente. Se propone probar primero la opción 1 y pasar a la 2 solo si falla.

Qué debe demostrar la prueba, dentro del service worker y sin permisos nuevos:

- Decodificar el resultado de `captureVisibleTab` sin generar solicitudes de red.
- Redimensionar a 1366 × 768 y leer los píxeles.
- Obtener el mismo pHash e histograma al repetir con la misma imagen.
- Registrar el tiempo, frente al máximo de 5 s de RNF-03.

## Consecuencias

- Opción 1: RNF-05 y el manifiesto quedan como están. Se corrige la sección 2.1.4 del documento, que hoy menciona offscreen.
- Opción 2: cambian a la vez el manifiesto, RNF-05, `manifiesto.test.js`, la arquitectura y la política de privacidad.
- En ambos casos el cambio de código se limita a `background/imagen.js`.
