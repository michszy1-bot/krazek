// Składa folder www/ dla natywnej wersji (Capacitor): te same pliki co na stronie, bez narzędzi i testów.
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'www');
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const item of ['index.html', 'manifest.webmanifest', 'sw.js', 'css', 'js', 'icons']) {
  cpSync(join(root, item), join(out, item), { recursive: true });
}
console.log('Gotowe: www/');
