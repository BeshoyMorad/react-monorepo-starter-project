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
  },
  resolve: {
    alias: {
      '@workspace/ui': path('../ui/src'),
      '@workspace/core': path('../core/src'),
      '@workspace/locales': path('../locales/src'),
      '@/tests': path('./tests'),
    },
  },
});
