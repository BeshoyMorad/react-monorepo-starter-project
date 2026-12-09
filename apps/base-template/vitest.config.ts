import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    // The specs need no .env file: this is the one variable the apps validate at startup.
    env: { VITE_API_BASE_URL: 'https://api.example.com' },
  },
  resolve: {
    alias: {
      '@workspace/ui/styles': path('../../packages/ui/src/css/index.css'),
      '@workspace/ui': path('../../packages/ui/src'),
      '@workspace/core': path('../../packages/core/src'),
      '@workspace/locales': path('../../packages/locales/src'),
      '@/tests': path('./tests'),
      '@': path('./src'),
    },
  },
});
