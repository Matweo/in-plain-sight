import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import Ajv from 'ajv';
import { parse } from 'tldts';

// KAN-16: el repositorio de referencias cumple su esquema (RNF-06).
const RAIZ = new URL('../../data/referencias/', import.meta.url);
const leer = (ruta) => JSON.parse(readFileSync(new URL(ruta, RAIZ), 'utf8'));
const validar = new Ajv({ allErrors: true, allowUnionTypes: true }).compile(leer('esquema.json'));
const archivos = readdirSync(new URL('sitios/', RAIZ)).filter((nombre) => nombre.endsWith('.json'));
const sitios = archivos.map((nombre) => leer(`sitios/${nombre}`));
const ejemplo = () => structuredClone(sitios.find((sitio) => sitio.id === 'bancolombia'));

describe('repositorio de referencias', () => {
  it('tiene los diez sitios', () => {
    expect(sitios).toHaveLength(10);
  });

  it.each(archivos)('%s cumple el esquema y su id coincide con el archivo', (nombre) => {
    const sitio = leer(`sitios/${nombre}`);
    expect(validar(sitio), JSON.stringify(validar.errors)).toBe(true);
    expect(`${sitio.id}.json`).toBe(nombre);
  });

  it('usa dominios registrables y no los repite entre sitios', () => {
    const dominios = sitios.flatMap((sitio) => sitio.dominiosOficiales);
    for (const dominio of dominios) expect(parse(dominio).domain).toBe(dominio);
    expect(new Set(dominios).size).toBe(dominios.length);
  });

  it('la página de referencia está verificada y pertenece a un dominio oficial', () => {
    for (const { paginaReferencia, dominiosOficiales } of sitios) {
      expect(paginaReferencia.verificada).not.toBeNull();
      expect(dominiosOficiales).toContain(parse(paginaReferencia.url).domain);
    }
  });
});

describe('esquema de un sitio', () => {
  const captura = { fecha: '2026-12-28', ancho: 1366, alto: 768, zoom: 1, densidadPixeles: 1, navegador: 'Chromium 1', equipo: 'equipo-1' };
  const visual = { version: '1', phash: '0123456789abcdef', histograma: Array(64).fill(1 / 64) };

  it('acepta un sitio con captura y huella visual', () => {
    expect(validar({ ...ejemplo(), captura, firmas: { dom: null, visual } })).toBe(true);
  });

  it('rechaza campos que no están en el esquema', () => {
    expect(validar({ ...ejemplo(), contrasena: 'x' })).toBe(false);
  });

  it('rechaza una URL con parámetros', () => {
    const sitio = ejemplo();
    sitio.paginaReferencia.url = 'https://svpersonas.apps.bancolombia.com/?sesion=1';
    expect(validar(sitio)).toBe(false);
  });

  it('rechaza firmas sin datos de captura', () => {
    expect(validar({ ...ejemplo(), firmas: { dom: null, visual } })).toBe(false);
  });

  it('rechaza un pHash que no tenga 64 bits', () => {
    expect(validar({ ...ejemplo(), captura, firmas: { dom: null, visual: { ...visual, phash: 'abc' } } })).toBe(false);
  });
});
