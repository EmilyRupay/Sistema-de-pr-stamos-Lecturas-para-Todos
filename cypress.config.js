import { defineConfig } from 'cypress';
import codeCoverageTask from '@cypress/code-coverage/task';

export default defineConfig({
  e2e: {
    // La app corre con `npm run dev:coverage` (Vite en el puerto 3000, código instrumentado)
    // y MSW simula el backend REST + GraphQL dentro del navegador.
    baseUrl: 'http://localhost:3000',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 800,
    video: false,
    defaultCommandTimeout: 8000,
    setupNodeEvents(on, config) {
      // Junta la cobertura de cada prueba y genera el reporte en coverage/e2e
      codeCoverageTask(on, config);
      return config;
    },
  },
});
