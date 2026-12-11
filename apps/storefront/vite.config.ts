import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { apiRoutesPlugin } from '@sv/http/dev';

const appDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => {
  // Mirror Vercel's per-project env scoping: load this app's env files into
  // process.env so api handlers see the same MONGODB_* values in dev.
  const env = loadEnv(mode, appDir, '');
  for (const [key, value] of Object.entries(env)) {
    if (process.env[key] === undefined && value !== undefined) process.env[key] = value;
  }
  return {
    plugins: [react(), apiRoutesPlugin(path.resolve(appDir, 'api'))],
    resolve: {
      alias: {
        '@': path.resolve(appDir, './src'),
        '@sv/config': path.resolve(appDir, '../../packages/config/src/index.ts'),
        '@sv/types': path.resolve(appDir, '../../packages/types/src/index.ts'),
      },
    },
    server: {
      port: 5173,
    },
    ssr: {
      noExternal: ['react-helmet-async'],
    },
  };
});
