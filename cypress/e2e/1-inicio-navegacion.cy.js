describe('Inicio y navegación', () => {
  it('entra directo a la página principal (sin login) y muestra el resumen', () => {
    cy.visitarApp('/');
    cy.contains('h1', 'Biblioteca Lecturas para Todos').should('be.visible');
    cy.get('[aria-label="Indicadores"]').within(() => {
      cy.contains('Títulos en el catálogo').prev().should('have.text', '39');
      cy.contains('Copias prestadas').prev().should('have.text', '25');
      cy.contains('Usuarios registrados').prev().should('have.text', '12');
      cy.contains('Préstamos atrasados').prev().should('have.text', '5');
    });
  });

  it('navega por el menú principal entre inicio, catálogo y usuarios', () => {
    cy.visitarApp('/');
    cy.get('nav[aria-label="Principal"]').contains('Catálogo').click();
    cy.url().should('include', '#/libros');
    cy.contains('h1', 'Catálogo de libros');

    cy.get('nav[aria-label="Principal"]').contains('Usuarios').click();
    cy.contains('h1', 'Usuarios y préstamos');

    cy.get('nav[aria-label="Principal"]').contains('Inicio').click();
    cy.contains('h1', 'Biblioteca Lecturas para Todos');
  });

  it('en el celular el menú se abre con el botón hamburguesa', () => {
    cy.viewport('iphone-x');
    cy.visitarApp('/');
    cy.get('nav[aria-label="Principal"]').should('not.be.visible');
    cy.get('button[aria-label="Abrir menú"]').click();
    cy.get('nav[aria-label="Principal"]').should('be.visible').contains('Usuarios').click();
    cy.contains('h1', 'Usuarios y préstamos');
    cy.get('nav[aria-label="Principal"]').should('not.be.visible');
  });

  it('una ruta inexistente muestra la página 404', () => {
    cy.visitarApp('/ruta-que-no-existe');
    cy.contains('Página no encontrada');
    cy.contains('a', 'Volver al inicio').click();
    cy.contains('h1', 'Biblioteca Lecturas para Todos');
  });
});
