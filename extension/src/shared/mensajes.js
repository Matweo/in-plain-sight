// Tipos de mensaje entre la ventana emergente, el service worker y el content script.
export const MENSAJES = Object.freeze({
  ANALIZAR: 'ips/analizar',
  RESULTADO: 'ips/resultado',
});

// Niveles de riesgo que puede devolver el sistema (RF-06).
export const NIVELES = Object.freeze({
  BAJO: 'bajo',
  MEDIO: 'medio',
  ALTO: 'alto',
  NO_CONCLUYENTE: 'no_concluyente',
});

// Esquemas de URL que el navegador no permite analizar (RF-01, CF-03).
const ESQUEMAS_NO_ANALIZABLES = ['chrome:', 'chrome-extension:', 'edge:', 'about:', 'view-source:', 'devtools:'];

export function esUrlAnalizable(url) {
  if (typeof url !== 'string' || url.length === 0) return false;
  let protocolo;
  try {
    protocolo = new URL(url).protocol;
  } catch {
    return false;
  }
  if (ESQUEMAS_NO_ANALIZABLES.includes(protocolo)) return false;
  return protocolo === 'http:' || protocolo === 'https:';
}
