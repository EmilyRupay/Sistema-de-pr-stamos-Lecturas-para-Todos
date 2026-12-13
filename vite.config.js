import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import istanbul from 'vite-plugin-istanbul';

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    tailwindcss(),
    // Instrumenta el código para medir la cobertura de las pruebas E2E con Cypress.
    // Solo se activa con VITE_COVERAGE=true (script `npm run e2e`).
    istanbul({
      include: 'src/*',
      exclude: ['node_modules', 'src/**/*.test.{js,jsx}', 'src/test-utils.jsx'],
      extension: ['.js', '.jsx'],
      requireEnv: true,
    }),
  ],
  // Rutas relativas en el build: funciona en GitHub Pages con cualquier nombre de repositorio
  base: command === 'build' ? './' : '/',
  server: { port: 3000 },
  build: { chunkSizeWarningLimit: 900 },
}));
