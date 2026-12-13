describe('Usuarios y libros prestados (GraphQL)', () => {
  it('lista a cada usuario con título, autor, ISBN y fechas de sus préstamos', () => {
    cy.visitarApp('/usuarios');
    cy.get('[data-testid="usuario-card"]').should('have.length', 12);
    cy.tarjetaUsuario('Valentina Soto').within(() => {
      cy.contains('Libros prestados (3)');
      cy.contains('El Hobbit');
      cy.contains('J. R. R. Tolkien');
      cy.contains('ISBN 978-956-013-001-3');
      cy.contains('4 dic 2026 → 18 dic 2026');
    });
  });

  it('busca usuarios y filtra los que tienen préstamos atrasados', () => {
    cy.visitarApp('/usuarios');
    cy.get('select').select('Con préstamos atrasados');
    cy.get('[data-testid="usuario-card"]').should('have.length', 5);

    cy.get('input[type="search"]').type('lucas');
    cy.get('[data-testid="usuario-card"]').should('have.length', 1).and('contain', 'Lucas Herrera');

    cy.get('input[type="search"]').clear();
    cy.get('input[type="search"]').type('nadie');
    cy.contains('No hay usuarios que coincidan');
  });

  it('abre el historial de un usuario con préstamos actuales y devueltos', () => {
    cy.visitarApp('/usuarios');
    cy.tarjetaUsuario('Camila Rojas').contains('Ver historial').click();

    cy.contains('h1', 'Camila Rojas');
    cy.get('[aria-label="Resumen del usuario"]').within(() => {
      cy.contains('Préstamos actuales').prev().should('have.text', '2');
      cy.contains('Devueltos').prev().should('have.text', '2');
    });
    cy.contains('Historial de devoluciones');
    cy.get('[data-testid="fila-prestamo"]').should('have.length', 4);

    // Desde un préstamo se abre el libro
    cy.contains('[data-testid="fila-prestamo"] a', 'Altazor').click();
    cy.contains('h1', 'Altazor');
  });

  it('un usuario inexistente muestra un mensaje', () => {
    cy.visitarApp('/usuarios/U999');
    cy.contains('Usuario no encontrado');
    cy.contains('a', 'Volver a usuarios').click();
    cy.contains('h1', 'Usuarios y préstamos');
  });
});
