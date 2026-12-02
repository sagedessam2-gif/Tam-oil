import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = import.meta.dirname;
const pages = ['index', 'about', 'principals', 'partner', 'shop', 'contact'];

// Replaces <!--@nav--> and <!--@footer--> in every page with the shared partials,
// so the built HTML is complete static markup (no JS needed to see the menu or footer).
function partials() {
  return {
    name: 'tam-partials',
    transformIndexHtml(html) {
      return html.replace(/<!--@(\w+)-->/g, (_, name) =>
        readFileSync(resolve(root, `src/partials/${name}.html`), 'utf8'),
      );
    },
  };
}

export default defineConfig({
  plugins: [partials()],
  server: { watch: { ignored: ['**/.raw/**'] } },
  build: {
    chunkSizeWarningLimit: 800, // three.js (~190 kB gzipped) is its own lazy chunk, loaded only on pages with a 3D scene
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, resolve(root, `${p}.html`)])),
    },
  },
});
