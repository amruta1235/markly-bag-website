import { defineConfig } from 'vite';
export default defineConfig({
  esbuild: { jsx: 'automatic' },
  build: { rollupOptions: { onwarn(warning, warn) {
    // Framer Motion's client boundary markers are harmless in a client-only Vite app.
    if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('use client')) return;
    warn(warning);
  } } }
});
