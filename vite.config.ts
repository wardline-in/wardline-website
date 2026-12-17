import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

// workerd resolves the "browser" export condition, which swaps TanStack Router's server-rendered
// scroll-restoration script for its client no-op. Point the SSR environment back at the server build
// so reloads and back/forward restore scroll position before hydration, as they did under Node.
// Applies to builds; dev pre-bundles router deps before this hook runs, so dev SSR omits the script.
function serverScrollRestorationScript(): Plugin {
  const specifier = "@tanstack/router-core/scroll-restoration-script";
  return {
    name: "wardline:server-scroll-restoration-script",
    enforce: "pre",
    applyToEnvironment: (environment) => environment.name === "ssr",
    async resolveId(source, importer, options) {
      if (source !== specifier) return null;
      const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
      return resolved && { ...resolved, id: resolved.id.replace(/client\.js$/, "server.js") };
    },
  };
}

// The Worker entry is `main` in wrangler.jsonc (src/server.ts). The Cloudflare plugin runs the
// SSR environment inside workerd in dev, preview and build, so bindings behave the same everywhere.
// Never set ssr.external or resolve.external: a Worker has no runtime module resolution.
// Never add response compression: Cloudflare compresses at the edge.
export default defineConfig({
  plugins: [
    serverScrollRestorationScript(),
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    tanstackStart({
      // Server-only modules must never reach the browser bundle.
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
    }),
    viteReact(),
  ],
  css: { transformer: "lightningcss" },
  resolve: {
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  server: { port: 8080 },
});
