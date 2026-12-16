// Service worker: coordina el análisis. Solo actúa cuando la ventana emergente lo pide (RF-01).
import { MENSAJES, NIVELES, esUrlAnalizable } from '../shared/mensajes.js';

chrome.runtime.onMessage.addListener((mensaje, _remitente, responder) => {
  if (mensaje?.tipo !== MENSAJES.ANALIZAR) return false;
  analizarPestanaActiva()
    .then(responder)
    .catch((error) => responder({ nivel: NIVELES.NO_CONCLUYENTE, motivo: String(error?.message ?? error) }));
  return true; // respuesta asíncrona
});

async function analizarPestanaActiva() {
  const [pestana] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!pestana || !esUrlAnalizable(pestana.url)) {
    return { nivel: NIVELES.NO_CONCLUYENTE, motivo: 'Esta página no se puede analizar.' };
  }
  // Los módulos de URL, DOM y visual se conectan aquí en las iteraciones 1 a 3.
  return { nivel: NIVELES.NO_CONCLUYENTE, motivo: 'El análisis todavía no está implementado.' };
}
