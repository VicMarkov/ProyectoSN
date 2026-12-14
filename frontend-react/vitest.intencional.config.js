import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Configuración aislada para ejecutar el caso fallido a propósito de la
// rúbrica: la configuración principal excluye los archivos *.intencional.test.*
// para que `npm run test:run` termine en verde.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    exclude: ['**/node_modules/**', '**/dist/**'],
  },
});
