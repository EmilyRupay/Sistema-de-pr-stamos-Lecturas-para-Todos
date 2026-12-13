import { graphql } from 'graphql';
import { libroConCopias, librosPorGenero, MAX_LIBROS_POR_GENERO } from './db';
import { libros } from './data';
import { rootValue, schema } from './schema';

const consultar = (source, variableValues) => graphql({ schema, source, rootValue, variableValues });

describe('backend mock: reglas de negocio', () => {
  test('las copias disponibles nunca son negativas y suman el total', () => {
    libros.map(libroConCopias).forEach((l) => {
      expect(l.copiasDisponibles).toBeGreaterThanOrEqual(0);
      expect(l.copiasDisponibles + l.copiasPrestadas).toBe(l.copiasTotales);
    });
  });

  test('los préstamos devueltos no cuentan como copias prestadas', () => {
    // "Crónica de una muerte anunciada" solo tiene un préstamo devuelto
    const cronica = libroConCopias(libros.find((l) => l.id === 'nov-07'));
    expect(cronica.copiasPrestadas).toBe(0);
    expect(cronica.prestatarios).toEqual([]);
  });

  test('cada género muestra como máximo 10 libros', () => {
    librosPorGenero().forEach((g) => expect(g.libros.length).toBeLessThanOrEqual(MAX_LIBROS_POR_GENERO));
  });
});

describe('backend mock: esquema GraphQL', () => {
  test('query libro devuelve copias y usuarios con préstamos activos', async () => {
    const { data } = await consultar(
      'query ($id: ID!) { libro(id: $id) { titulo copiasDisponibles prestamosActivos { estado usuario { nombre } } } }',
      { id: 'cf-02' }
    );
    expect(data.libro.titulo).toBe('1984');
    expect(data.libro.copiasDisponibles).toBe(0);
    expect(data.libro.prestamosActivos.map((p) => p.usuario.nombre)).toEqual([
      'Benjamín Silva',
      'Joaquín Reyes',
      'Matías González',
    ]);
  });

  test('query usuario devuelve todo su historial o solo los activos', async () => {
    const q = 'query ($id: ID!, $s: Boolean) { usuario(id: $id) { nombre prestamos(soloActivos: $s) { estado libro { isbn } } } }';
    const todos = await consultar(q, { id: 'U001', s: false });
    const activos = await consultar(q, { id: 'U001', s: true });
    expect(todos.data.usuario.prestamos).toHaveLength(4);
    expect(activos.data.usuario.prestamos).toHaveLength(2);
    expect(activos.data.usuario.prestamos[0].libro.isbn).toMatch(/^978-/);
  });

  test('query usuarios incluye el total de préstamos activos', async () => {
    const { data } = await consultar('{ usuarios { id totalPrestamosActivos } }');
    expect(data.usuarios).toHaveLength(12);
    expect(data.usuarios.find((u) => u.id === 'U003').totalPrestamosActivos).toBe(3);
  });

  test('un id inexistente devuelve null', async () => {
    const { data } = await consultar('{ libro(id: "x") { id } usuario(id: "y") { id } }');
    expect(data).toEqual({ libro: null, usuario: null });
  });
});
