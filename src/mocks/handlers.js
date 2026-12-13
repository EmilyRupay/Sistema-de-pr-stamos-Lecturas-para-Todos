import { http, graphql, HttpResponse, delay } from 'msw';
import { graphql as ejecutarGraphQL } from 'graphql';
import { GENEROS } from './data';
import { librosPorGenero, listarGeneros, resumen } from './db';
import { rootValue, schema } from './schema';

// Latencia simulada para ver los estados de carga en el navegador (0 en las pruebas)
export const LATENCIA_MS = import.meta.env.MODE === 'test' ? 0 : 400;

export const handlers = [
  // ───────────────────────── REST ─────────────────────────

  // GET /api/resumen → indicadores generales de la biblioteca
  http.get('*/api/resumen', async () => {
    await delay(LATENCIA_MS);
    return HttpResponse.json(resumen());
  }),

  // GET /api/generos → géneros literarios con su cantidad de libros
  http.get('*/api/generos', async () => {
    await delay(LATENCIA_MS);
    return HttpResponse.json(listarGeneros());
  }),

  // GET /api/libros?genero=Novela → libros agrupados por género (máximo 10 por género)
  http.get('*/api/libros', async ({ request }) => {
    await delay(LATENCIA_MS);
    const genero = new URL(request.url).searchParams.get('genero');

    if (genero && !GENEROS.includes(genero)) {
      return HttpResponse.json({ mensaje: `El género "${genero}" no existe` }, { status: 400 });
    }
    return HttpResponse.json(librosPorGenero(genero));
  }),

  // ──────────────────────── GraphQL ───────────────────────

  // POST /graphql → cualquier query se ejecuta contra el esquema del backend mock
  graphql.operation(async ({ query, variables }) => {
    await delay(LATENCIA_MS);
    const resultado = await ejecutarGraphQL({ schema, source: query, rootValue, variableValues: variables });
    return HttpResponse.json(resultado);
  }),
];
