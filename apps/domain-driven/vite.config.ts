import { fileURLToPath, URL } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { visualizer } from 'rollup-plugin-visualizer';
import { generateLocaleTypes } from './scripts/generate-locale-types.ts';

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));

// Matches files inside one of the named packages. Anchored to the package folder: a bare `/react/`
// would also match `@unovis/react/` and pull the whole chart library into the framework chunk.
const inPackages = (names: string): RegExp =>
  new RegExp(String.raw`[\\/]node_modules[\\/](?:${names})[\\/]`);

/**
 * Long-lived vendor chunks, so an app deploy keeps them cached, and one chunk per domain.
 * Rolldown puts the dependencies of what a group captures into that group too, so the order
 * matters: the framework group has the highest priority (it claims React before the form or UI
 * groups can take it as one of their dependencies), and the code every domain shares (the app's
 * own `src`, the workspace packages) is claimed before the domains. Otherwise the first domain
 * would swallow it, and a user of another domain would have to download that domain's chunk.
 */
const chunkGroups = [
  {
    name: (id: string) => {
      const locale = id.match(/[/\\]locales[/\\](en|ar)(?:[/\\]|\.json$)/)?.[1];
      return locale ? `locale-${locale}` : null;
    },
    priority: 50,
  },
  {
    name: 'vendor-react',
    test: inPackages('react|react-dom|scheduler|react-router|zustand'),
    priority: 40,
  },
  {
    name: 'vendor-radix',
    test: inPackages(String.raw`radix-ui|@radix-ui[\\/][^\\/]+`),
    priority: 30,
  },
  {
    // One chunk per domain: its own code only. What several domains share (the packages) is
    // claimed first, so a portal never has to download another portal's chunk.
    name: 'workspace-shared',
    test: /[\\/]packages[\\/](ui|core|locales)[\\/]src[\\/]/,
    minShareCount: 2,
    priority: 25,
  },
  {
    // The app's own shared code (api client, router, stores, locales). Claimed before the domains,
    // or a domain's group would take it in as a dependency and the entry would load that domain.
    name: 'app-shared',
    test: /[\\/]apps[\\/][^\\/]+[\\/]src[\\/](?!domains[\\/])/,
    priority: 26,
  },
  {
    // The routes and query-key files stay in the entry (the router imports them to know the
    // URLs); the layouts and pages they load lazily are what each domain's chunk holds.
    name: (id: string) => {
      if (/\.(routes|keys)\.tsx?$/.test(id)) return null;
      const domain = id.match(/[\\/]src[\\/]domains[\\/]([^\\/]+)[\\/]/)?.[1];
      return domain ? `domain-${domain}` : null;
    },
    priority: 20,
  },
  { name: 'vendor-tanstack', test: inPackages(String.raw`@tanstack[\\/][^\\/]+`), priority: 30 },
  {
    name: 'vendor-form',
    test: inPackages(String.raw`react-hook-form|@hookform[\\/][^\\/]+|yup`),
    priority: 30,
  },
];

/**
 * Our own modules do nothing when imported except CSS, so a module none of whose exports is used
 * can be dropped. Without this, importing one thing from `@/components` would put every
 * component, the chart library and libphonenumber in the entry chunk.
 */
const srcHasNoSideEffects = (id: string): boolean | undefined =>
  /[\\/]src[\\/]/.test(id) && !/\.css$/.test(id) ? false : undefined;

/** Keeps `MessageSchema` in sync as English locale files are added or removed. */
const localeTypesPlugin = (): Plugin => ({
  name: 'locale-types',
  buildStart() {
    generateLocaleTypes();
  },
  configureServer(server) {
    const sync = (file: string) => {
      if (/[/\\]locales[/\\]en(?:[/\\][^/\\]+)?\.json$/.test(file)) generateLocaleTypes();
    };
    server.watcher.on('add', sync).on('unlink', sync);
  },
});

/** `pnpm analyze` sets ANALYZE: the build then writes and opens a treemap of the bundle (stats.html). */
const analyzePlugins = (): Plugin[] =>
  process.env.ANALYZE
    ? [
        visualizer({
          filename: 'stats.html',
          gzipSize: true,
          brotliSize: true,
          open: true,
        }) as Plugin,
      ]
    : [];

export default defineConfig(() => {
  return {
    build: {
      outDir: 'dist',
      target: 'esnext',
      chunkSizeWarningLimit: 1000,
      rolldownOptions: {
        treeshake: { moduleSideEffects: srcHasNoSideEffects },
        checks: {
          invalidAnnotation: false,
          pluginTimings: false,
        },
        output: {
          assetFileNames: 'project_assets/[name]-[hash][extname]',
          chunkFileNames: 'project_assets/[name]-[hash].js',
          entryFileNames: 'project_assets/[name]-[hash].js',
          codeSplitting: { groups: chunkGroups },
        },
      },
    },

    plugins: [localeTypesPlugin(), react(), tailwindcss(), ...analyzePlugins()],

    server: { port: 3003, strictPort: false },

    resolve: {
      // One copy of React for the app and the packages.
      dedupe: ['react', 'react-dom'],
      alias: {
        '@workspace/ui/styles': path('../../packages/ui/src/css/index.css'),
        '@workspace/ui': path('../../packages/ui/src'),
        '@workspace/core': path('../../packages/core/src'),
        '@workspace/locales': path('../../packages/locales/src'),
        '@/tests': path('./tests'),
        '@': path('./src'),
      },
    },
  };
});
