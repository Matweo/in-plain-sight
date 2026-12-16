import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

const manifiesto = JSON.parse(readFileSync(new URL('../manifest.json', import.meta.url), 'utf8'));

// RNF-05: el manifiesto solo declara los permisos aprobados.
// Si la decisión 001 exige offscreen, se agrega aquí y en RNF-05 a la vez.
const PERMISOS_APROBADOS = ['activeTab', 'scripting'];

describe('manifiesto', () => {
  it('usa Manifest V3', () => {
    expect(manifiesto.manifest_version).toBe(3);
  });

  it('solo declara permisos aprobados', () => {
    for (const permiso of manifiesto.permissions ?? []) {
      expect(PERMISOS_APROBADOS).toContain(permiso);
    }
  });

  it('no pide acceso a todos los sitios', () => {
    expect(manifiesto.host_permissions ?? []).toHaveLength(0);
    expect(manifiesto.content_scripts ?? []).toHaveLength(0);
  });
});
