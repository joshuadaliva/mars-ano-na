import { defineConfig } from 'vite';

// The game file is big and is needed right after the loading bar, so the page asks for it at once.
const fetchGameEarly = {
  name: 'fetch-game-early',
  transformIndexHtml: {
    order: 'post',
    handler(html, { bundle }) {
      const game = Object.values(bundle || {}).find(f => f.type == 'chunk' && f.isDynamicEntry);
      return game && [{ tag: 'link', attrs: { rel: 'modulepreload', crossorigin: true, href: './' + game.fileName }, injectTo: 'head' }];
    }
  }
};

export default defineConfig(({ mode }) => ({
  base: './',   // addresses without a leading slash also work inside a phone app
  plugins: [fetchGameEarly],
  build: {
    target: 'es2022',
    minify: mode != 'test',   // the tests look inside the game, so there the names must stay readable
    chunkSizeWarningLimit: 1500,
    rollupOptions: { treeshake: mode != 'test' }
  }
}));
