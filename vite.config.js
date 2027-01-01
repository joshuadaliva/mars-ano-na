import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vite';

// The game file is big and is needed right after the loading bar, so the page asks for it at once.
const fetchGameEarly = {
  name: 'fetch-game-early',
  transformIndexHtml: {
    order: 'post',
    handler(html, { bundle }) {
      const game = Object.values(bundle || {}).find(f => f.type == 'chunk' && f.name == 'all');
      return game && [{ tag: 'link', attrs: { rel: 'modulepreload', crossorigin: true, href: './' + game.fileName }, injectTo: 'head' }];
    }
  }
};

// build.json tells which version this is, for the live update. version: when the last change was saved in git. id: the same for the same files,
// so a change that players cannot see (a test, the README) is not offered to them.
let out;
const buildNumber = {
  name: 'build-number', apply: 'build',
  configResolved(c) { out = c.build.outDir },
  closeBundle() {
    let version; try { version = +execSync('git log -1 --format=%ct', { stdio: ['ignore', 'pipe', 'ignore'] }) } catch (e) { version = Math.floor(Date.now() / 1000) }
    const id = createHash('sha256'); rmSync(join(out, 'build.json'), { force: true });
    for (const f of readdirSync(out, { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => join(f.parentPath, f.name)).sort()) id.update(f.slice(out.length)).update(readFileSync(f));
    writeFileSync(join(out, 'build.json'), JSON.stringify({ version, id: id.digest('hex').slice(0, 16) }));
  }
};

export default defineConfig(({ mode }) => ({
  base: './',   // addresses without a leading slash also work inside a phone app
  plugins: [fetchGameEarly, buildNumber],
  build: {
    target: 'es2022',
    minify: mode != 'test',   // the tests look inside the game, so there the names must stay readable
    chunkSizeWarningLimit: 1500,
    rollupOptions: { treeshake: mode != 'test' }
  }
}));
