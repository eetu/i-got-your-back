import { resolve } from "node:path";
import process from "node:process";

import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";

const igyb = resolve(import.meta.dirname, "../../packages/igyb/src");

// Pure client-side gallery — no backend, no proxy.
export default defineConfig({
  plugins: [
    sveltekit({
      preprocess: vitePreprocess(),
      compilerOptions: {
        // Force runes mode (Svelte 5), skipping node_modules. Removable in Svelte 6.
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
      },
      // Pure SPA: no server runtime. The known route prerenders to a static shell page
      // (see +layout.ts) so / loads with a real 200; the fallback must be 404.html
      // because GitHub Pages has no rewrites — an unknown path (or a hard refresh on a
      // client-only URL) serves 404.html, which boots the SPA router.
      adapter: adapter({
        pages: "dist",
        assets: "dist",
        fallback: "404.html",
        precompress: false,
        strict: true,
      }),
      // GitHub Pages serves this under /<repo> — the deploy workflow sets BASE_PATH.
      paths: { base: (process.env.BASE_PATH ?? "") as "" | `/${string}` },
      serviceWorker: { register: false },
    }),
  ],
  // Resolve the workspace library from source, so dev/build need no prior package build;
  // tsconfig.json `paths` mirrors this for svelte-check. Published, the app would depend
  // on @anarkisti/igyb proper.
  resolve: {
    alias: {
      "@anarkisti/igyb/core": `${igyb}/index.ts`,
      "@anarkisti/igyb/registry": `${igyb}/registry.ts`,
      "@anarkisti/igyb/svelte": `${igyb}/svelte/Background.svelte`,
    },
  },
});
