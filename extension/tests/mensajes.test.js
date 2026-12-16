import { describe, expect, it } from 'vitest';
import { esUrlAnalizable } from '../src/shared/mensajes.js';

describe('esUrlAnalizable (RF-01, CF-03)', () => {
  it('acepta páginas públicas http y https', () => {
    expect(esUrlAnalizable('https://www.bancolombia.com/personas')).toBe(true);
    expect(esUrlAnalizable('http://ejemplo.test/')).toBe(true);
  });

  it('rechaza páginas internas del navegador', () => {
    expect(esUrlAnalizable('chrome://extensions')).toBe(false);
    expect(esUrlAnalizable('chrome-extension://abc/popup.html')).toBe(false);
    expect(esUrlAnalizable('about:blank')).toBe(false);
  });

  it('rechaza valores vacíos o inválidos', () => {
    expect(esUrlAnalizable('')).toBe(false);
    expect(esUrlAnalizable(undefined)).toBe(false);
    expect(esUrlAnalizable('no es una url')).toBe(false);
  });
});
