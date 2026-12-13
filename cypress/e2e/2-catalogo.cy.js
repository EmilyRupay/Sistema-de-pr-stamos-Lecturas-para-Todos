describe('Catálogo: filtrado por género y disponibilidad', () => {
  it('muestra todos los géneros con un máximo de 10 libros por género', () => {
    cy.visitarApp('/libros');
    cy.get('[data-testid="grupo-genero"]').should('have.length', 5);
    cy.get('[data-testid="grupo-genero"]')
      .first()
      .within(() => {
        cy.contains('h2', 'Novela');
        cy.get('[data-testid="libro-card"]').should('have.length', 10);
        cy.contains('Se muestran los primeros 10 de 12 libros');
      });
  });

  it('filtra por género desde la página de inicio y desde los botones', () => {
    cy.visitarApp('/');
    cy.get('[aria-labelledby="titulo-generos"]').contains('Fantasía').click();
    cy.url().should('include', 'genero=Fantas');
    cy.get('[data-testid="grupo-genero"]').should('have.length', 1);
    cy.get('[data-testid="libro-card"]').should('have.length', 8);

    cy.get('nav[aria-label="Géneros"]').contains('Poesía').click();
    cy.get('[data-testid="libro-card"]').should('have.length', 5);
    cy.get('nav[aria-label="Géneros"]').contains('a', 'Poesía').should('have.attr', 'aria-current', 'page');
  });

  it('cada libro muestra datos, copias prestadas/disponibles y quién lo tiene', () => {
    cy.visitarApp('/libros?genero=Ciencia ficción');
    cy.tarjetaLibro('1984').within(() => {
      cy.contains('George Orwell');
      cy.contains('978-956-022-002-8');
      cy.contains('0 disponibles');
      cy.contains('3 prestadas de 3');
      cy.contains('a', 'Benjamín Silva');
      cy.contains('Atrasado');
    });
  });

  it('busca por título, autor o ISBN y filtra solo libros disponibles', () => {
    cy.visitarApp('/libros?genero=Ciencia ficción');
    cy.get('[data-testid="libro-card"]').should('have.length', 7);

    cy.contains('label', 'Solo con copias disponibles').click();
    cy.get('[data-testid="libro-card"]').should('have.length', 6).and('not.contain', '1984');

    cy.get('input[type="search"]').type('bradbury');
    cy.get('[data-testid="libro-card"]').should('have.length', 2);

    cy.get('input[type="search"]').clear();
    cy.get('input[type="search"]').type('xyz');
    cy.contains('No encontramos libros');

    cy.contains('button', 'Limpiar filtros').click();
    cy.get('[data-testid="libro-card"]').should('have.length', 7);
  });
});
