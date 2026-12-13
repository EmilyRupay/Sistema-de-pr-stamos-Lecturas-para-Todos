import { setupServer } from 'msw/node';
import { handlers } from './handlers';

// Backend mock en Node (pruebas unitarias con Jest)
export const server = setupServer(...handlers);
