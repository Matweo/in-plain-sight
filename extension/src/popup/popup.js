// Ventana emergente: inicia el análisis solo con la acción del usuario (RF-01) y muestra el resultado (RF-08).
import { MENSAJES } from '../shared/mensajes.js';

const boton = document.getElementById('analizar');
const estado = document.getElementById('estado');

boton.addEventListener('click', async () => {
  boton.disabled = true;
  estado.textContent = 'Analizando…';
  try {
    const resultado = await chrome.runtime.sendMessage({ tipo: MENSAJES.ANALIZAR });
    estado.textContent = resultado?.motivo ?? `Nivel: ${resultado?.nivel}`;
  } catch (error) {
    estado.textContent = 'No se pudo completar el análisis.';
    console.error(error);
  } finally {
    boton.disabled = false;
  }
});
