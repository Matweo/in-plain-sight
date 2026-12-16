// Empaqueta la extensión en dist/ con esbuild. Todo el código queda local: Manifest V3 no permite código remoto.
import { build } from 'esbuild';
import { cp, mkdir, rm } from 'node:fs/promises';

const salida = 'dist';
await rm(salida, { recursive: true, force: true });
await mkdir(`${salida}/popup`, { recursive: true });

const comun = { bundle: true, target: 'chrome116', logLevel: 'info', sourcemap: false };

await build({ ...comun, entryPoints: ['src/background/service-worker.js'], outfile: `${salida}/background/service-worker.js`, format: 'esm' });
await build({ ...comun, entryPoints: ['src/popup/popup.js'], outfile: `${salida}/popup/popup.js`, format: 'esm' });
await build({ ...comun, entryPoints: ['src/content/extractor-dom.js'], outfile: `${salida}/content/extractor-dom.js`, format: 'iife' });

await cp('manifest.json', `${salida}/manifest.json`);
await cp('src/popup/popup.html', `${salida}/popup/popup.html`);
await cp('src/popup/popup.css', `${salida}/popup/popup.css`);
