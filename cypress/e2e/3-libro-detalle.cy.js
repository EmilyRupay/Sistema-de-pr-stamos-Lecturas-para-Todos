describe('Detalle de un libro (GraphQL)', () => {
  it('desde el catálogo abre el libro y ve los usuarios que lo tienen prestado', () => {
    cy.visitarApp('/libros?genero=Ciencia ficción');
    cy.tarjetaLibro('1984').contains('Ver detalle').click();

    cy.url().should('include', '#/libros/cf-02');
    cy.contains('h1', '1984');
    cy.get('[data-testid="copias-totales"]').should('have.text', '3');
    cy.get('[data-testid="fila-prestamo"]').should('have.length', 3);
    cy.get('[data-testid="fila-prestamo"]').first().should('contain', 'Benjamín Silva').and('contain', 'Atrasado');

    // Ir a la ficha de un usuario prestatario
    cy.contains('[data-testid="fila-prestamo"] a', 'Joaquín Reyes').click();
    cy.contains('h1', 'Joaquín Reyes');
  });

  it('un libro sin préstamos indica que todas las copias están disponibles', () => {
    cy.visitarApp('/libros/nov-04');
    cy.contains('h1', 'Pedro Páramo');
    cy.contains('Todas las copias están disponibles');
    cy.contains('nav a', 'Novela').click();
    cy.get('[data-testid="libro-card"]').should('have.length', 10);
  });

  it('un libro inexistente muestra un mensaje', () => {
    cy.visitarApp('/libros/no-existe');
    cy.contains('Libro no encontrado');
    cy.contains('a', 'Volver al catálogo').click();
    cy.contains('h1', 'Catálogo de libros');
  });
});
