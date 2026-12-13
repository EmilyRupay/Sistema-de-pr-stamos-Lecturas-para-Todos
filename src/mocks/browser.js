import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

// Backend mock en el navegador (desarrollo, GitHub Pages y Cypress)
export const worker = setupWorker(...handlers);
