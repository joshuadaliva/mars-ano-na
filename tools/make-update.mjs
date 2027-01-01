// After the build, on the website only: packs the whole game into dist/update/game.zip, and writes dist/update/latest.json.
// The Android app reads latest.json when it opens, and downloads the zip when it is newer (src/ui/update.js).
// Not for the app itself: it would carry the game twice.
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { zipSync } from 'fflate';

const dist = process.argv[2] || 'dist', out = join(dist, 'update'), { update } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)));
rmSync(out, { recursive: true, force: true });
const files = {};
for (const f of readdirSync(dist, { recursive: true, withFileTypes: true })) if (f.isFile()) { const p = join(f.parentPath, f.name), name = p.slice(dist.length).replace(/^[\\/]+/, '').replaceAll('\\', '/'); files[name] = readFileSync(p) }
for (const f of ['index.html', 'build.json']) if (!files[f]) throw new Error(f + ' is missing: build the game first');
const zip = zipSync(files, { level: 9, mtime: new Date('2026-01-01T00:00:00') }), { version, id } = JSON.parse(files['build.json']);
mkdirSync(out);
writeFileSync(join(out, 'game.zip'), zip);
writeFileSync(join(out, 'latest.json'), JSON.stringify({ version, id, zip: 'game.zip', size: zip.length, sha256: createHash('sha256').update(zip).digest('hex'), ...update }));
console.log('update', version, id, (zip.length / 1048576).toFixed(1) + ' MB');
