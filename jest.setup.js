import '@testing-library/jest-dom';
import { server } from './src/mocks/server';

// MSW intercepta todas las llamadas REST y GraphQL durante las pruebas.
// Si alguna petición no tiene handler, la prueba falla (no hay llamadas reales).
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
