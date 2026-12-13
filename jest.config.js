/** Configuración de Jest: pruebas unitarias con React Testing Library + MSW. */
export default {
  // jsdom con fetch/Request/Response nativos de Node (necesarios para MSW 2)
  testEnvironment: 'jest-fixed-jsdom',
  testEnvironmentOptions: { customExportConditions: [''] },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  // Algunas dependencias de MSW se publican solo como ESM: se transforman con Babel
  transform: { '^.+\\.(mjs|js|jsx)$': 'babel-jest' },
  transformIgnorePatterns: ['/node_modules/(?!until-async/).+\\.(js|cjs|json)$'],
  moduleNameMapper: { '\\.(css)$': 'identity-obj-proxy' },
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx', // Punto de entrada del navegador (lo cubren las pruebas E2E)
    '!src/mocks/browser.js', // Service worker del navegador (lo cubren las pruebas E2E)
    '!src/test-utils.jsx',
    '!src/**/*.test.{js,jsx}',
  ],
  coverageDirectory: 'coverage/unit',
  coverageReporters: ['text', 'text-summary', 'lcov', 'html'],
  // La pauta exige más de 70 %: si la cobertura baja de ese valor, Jest falla
  coverageThreshold: {
    global: { statements: 70, branches: 70, functions: 70, lines: 70 },
  },
};
