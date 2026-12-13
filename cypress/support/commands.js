// Comandos personalizados para las pruebas E2E.

// Abre una ruta de la app (usa HashRouter, por eso el "#")
Cypress.Commands.add('visitarApp', (ruta = '/') => {
  cy.visit(`/#${ruta}`);
});

// Devuelve la tarjeta de un libro del catálogo por su título
Cypress.Commands.add('tarjetaLibro', (titulo) => cy.contains('[data-testid="libro-card"]', titulo));

// Devuelve la tarjeta de un usuario por su nombre
Cypress.Commands.add('tarjetaUsuario', (nombre) => cy.contains('[data-testid="usuario-card"]', nombre));
