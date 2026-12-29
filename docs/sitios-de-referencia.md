# Sitios de referencia y sus tres páginas

- Estado: borrador para revisión cruzada (KAN-17)
- Verificación: 2026-12-28, desde Colombia, con el navegador integrado de la aplicación de Claude (Chrome 156), sin iniciar sesión ni enviar formularios

Los diez sitios de la tabla A5 siguen disponibles y cada uno tiene al menos tres páginas públicas. No se reemplaza ninguno. Cinco necesitan un ajuste frente a A5, de dominio o de página; ver la decisión 006.

| Sitio | Referencia | Calibración | Prueba final |
|---|---|---|---|
| Bancolombia | https://svpersonas.apps.bancolombia.com/autenticacion | https://www.bancolombia.com/personas | https://www.bancolombia.com/personas/canales/sucursal-virtual |
| Davivienda | https://transacciones.davivienda.com/transaccional/personas/nuevo/login.jsf | https://www.davivienda.com/ | https://www.davivienda.com/personas/pse |
| Banco de Bogotá | https://virtual.bancodebogota.co/ | https://www.bancodebogota.com/personas | https://www.bancodebogota.com/atencion-al-cliente/seguridad-bancaria |
| BBVA Colombia | https://personas.bbvanet.com.co/ | https://www.bbva.com.co/ | https://www.bbva.com.co/personas/servicios-digitales/net.html |
| Banco Falabella | https://www.bancofalabella.com.co/ (panel de ingreso abierto) | https://www.bancofalabella.com.co/cuenta-de-ahorros | https://www.bancofalabella.com.co/cdt |
| PSE | https://registro.pse.com.co/PSEUserRegister/ | https://www.pse.com.co/persona | https://www.pse.com.co/persona-centro-de-ayuda |
| DIAN | https://muisca.dian.gov.co/WebArquitectura/DefLogin.faces | https://www.dian.gov.co/ | https://www.dian.gov.co/tramitesservicios/tramites-y-servicios/tributarios/Paginas/RUT.aspx |
| SIMIT | https://www.fcm.org.co/simit/ | https://www.fcm.org.co/preguntas-frecuentes-simit/ | https://www.fcm.org.co/tramites/ |
| Prosperidad Social | https://rentaciudadana.prosperidadsocial.gov.co/ | https://prosperidadsocial.gov.co/ | https://prosperidadsocial.gov.co/transparencia/tramites-y-servicios/ |
| Enel Colombia | https://www.enel.com.co/es/AccessMyEnel.html | https://www.enel.com.co/ | https://www.enel.com.co/es/personas/ayuda.html |

Las direcciones se guardan sin parámetros. DIAN y Enel agregan parámetros de sesión al cargar, que no se registran.

## Observaciones para otras tareas

**Firma DOM (KAN-20, KAN-22)**

- BBVA construye su página con shadow DOM: un recorrido normal ve 117 elementos y ningún campo de contraseña; al entrar en los shadow roots abiertos se ven 439 y aparece el campo. Un extractor que los ignore no ve el formulario.
- En Banco de Bogotá el formulario se ve en pantalla, pero sus campos no aparecieron en el documento principal ni en los shadow roots abiertos. La página también usa iframes. Falta averiguar dónde están.
- Contar solo campos `type="password"` no basta. Bancolombia pide la clave en un campo de texto enmascarado con CSS (`-webkit-text-security`), y Davivienda la pide después de escribir el documento, así que su página de ingreso no la muestra.

**Marca fuera de su dominio (KAN-19)**

- `pse`, `fcm`, `dian` y `enel` son cadenas cortas que pueden aparecer dentro de otras palabras. La marca debe compararse por partes del nombre de host y no como subcadena.
- Existen dominios legítimos de los mismos grupos que no están en el repositorio, como `falabella.com.co`, `segurosfalabella.com.co` y `grupobancolombia.com`. El indicador los marcaría; por sí solo no debe producir una alerta.

**Captura (KAN-24, KAN-28, decisión 004)**

- SIMIT abre una ventana informativa sobre la página, y Enel y Falabella muestran un aviso de cookies. Hay que definir si se cierran antes de capturar la referencia, porque cambian el pHash y el histograma.
