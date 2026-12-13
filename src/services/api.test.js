import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { getGeneros, getLibros, getResumen } from './api';

describe('servicio REST', () => {
  test('getResumen devuelve los indicadores de la biblioteca', async () => {
    const r = await getResumen();
    expect(r).toEqual(
      expect.objectContaining({ totalLibros: 39, totalUsuarios: 12, prestamosAtrasados: 5 })
    );
    expect(r.copiasPrestadas + r.copiasDisponibles).toBe(r.totalCopias);
  });

  test('getGeneros devuelve los 5 géneros con su cantidad de libros', async () => {
    const generos = await getGeneros();
    expect(generos).toHaveLength(5);
    expect(generos[0]).toEqual({ nombre: 'Novela', totalLibros: 12 });
  });

  test('getLibros sin género devuelve un grupo por género con máximo 10 libros', async () => {
    const grupos = await getLibros();
    expect(grupos).toHaveLength(5);
    grupos.forEach((g) => expect(g.libros.length).toBeLessThanOrEqual(10));
    expect(grupos[0]).toEqual(expect.objectContaining({ genero: 'Novela', total: 12 }));
    expect(grupos[0].libros).toHaveLength(10);
  });

  test('getLibros con género devuelve solo ese género', async () => {
    const grupos = await getLibros('Poesía');
    expect(grupos).toHaveLength(1);
    expect(grupos[0].libros.every((l) => l.genero === 'Poesía')).toBe(true);
  });

  test('un género inexistente responde 400 con un mensaje', async () => {
    await expect(getLibros('Terror')).rejects.toThrow('El género "Terror" no existe');
  });

  test('si el error no trae JSON se usa un mensaje genérico', async () => {
    server.use(http.get('*/api/resumen', () => new HttpResponse('caído', { status: 503 })));
    await expect(getResumen()).rejects.toThrow('Error 503 al consultar el servidor');
  });
});
