import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { crearStore } from './index';
import {
  alternarSoloDisponibles,
  cambiarBusqueda,
  cargarGeneros,
  cargarLibros,
  limpiarFiltros,
  selectGruposFiltrados,
  selectTotalFiltrados,
} from './catalogoSlice';
import { cargarResumen } from './resumenSlice';
import { cambiarBusquedaUsuarios, cambiarFiltroUsuarios, filtrarUsuarios } from './usuariosSlice';

describe('Redux: catálogo', () => {
  test('cargarLibros guarda los grupos y el género seleccionado', async () => {
    const store = crearStore();
    const promesa = store.dispatch(cargarLibros('Fantasía'));
    expect(store.getState().catalogo.estado).toBe('cargando');
    expect(store.getState().catalogo.generoSeleccionado).toBe('Fantasía');

    await promesa;
    const { estado, grupos } = store.getState().catalogo;
    expect(estado).toBe('listo');
    expect(grupos).toHaveLength(1);
    expect(grupos[0].libros).toHaveLength(8);
  });

  test('cargarLibros sin argumento pide todos los géneros', async () => {
    const store = crearStore();
    await store.dispatch(cargarLibros());
    expect(store.getState().catalogo.generoSeleccionado).toBe('');
    expect(store.getState().catalogo.grupos).toHaveLength(5);
  });

  test('cargarLibros guarda el error si la API falla', async () => {
    server.use(http.get('*/api/libros', () => HttpResponse.json({ mensaje: 'Sin servicio' }, { status: 500 })));
    const store = crearStore();
    await store.dispatch(cargarLibros(''));
    expect(store.getState().catalogo).toEqual(
      expect.objectContaining({ estado: 'error', error: 'Sin servicio', grupos: [] })
    );
  });

  test('cargarGeneros guarda la lista de géneros', async () => {
    const store = crearStore();
    await store.dispatch(cargarGeneros());
    expect(store.getState().catalogo.generos.map((g) => g.nombre)).toContain('Misterio');
  });

  test('los selectores aplican búsqueda y "solo disponibles"', async () => {
    const store = crearStore();
    await store.dispatch(cargarLibros('Ciencia ficción'));
    expect(selectTotalFiltrados(store.getState())).toBe(7);

    store.dispatch(alternarSoloDisponibles());
    // "1984" no tiene copias disponibles
    expect(selectGruposFiltrados(store.getState())[0].libros.map((l) => l.titulo)).not.toContain('1984');
    expect(selectTotalFiltrados(store.getState())).toBe(6);

    store.dispatch(cambiarBusqueda('bradbury'));
    expect(selectTotalFiltrados(store.getState())).toBe(2);

    store.dispatch(cambiarBusqueda('978-956-024')); // Búsqueda por ISBN
    expect(selectTotalFiltrados(store.getState())).toBe(1);

    store.dispatch(limpiarFiltros());
    expect(store.getState().catalogo.busqueda).toBe('');
    expect(store.getState().catalogo.soloDisponibles).toBe(false);
  });
});

describe('Redux: resumen', () => {
  test('cargarResumen guarda los indicadores', async () => {
    const store = crearStore();
    await store.dispatch(cargarResumen());
    expect(store.getState().resumen.estado).toBe('listo');
    expect(store.getState().resumen.datos.totalLibros).toBe(39);
  });

  test('cargarResumen guarda el error', async () => {
    server.use(http.get('*/api/resumen', () => HttpResponse.json({ mensaje: 'Caído' }, { status: 500 })));
    const store = crearStore();
    await store.dispatch(cargarResumen());
    expect(store.getState().resumen).toEqual(expect.objectContaining({ estado: 'error', error: 'Caído' }));
  });
});

describe('Redux: filtros de usuarios', () => {
  const lista = [
    { nombre: 'Ana Pérez', email: 'ana@correo.cl', totalPrestamosActivos: 0, prestamos: [] },
    { nombre: 'Luis Soto', email: 'luis@correo.cl', totalPrestamosActivos: 1, prestamos: [{ estado: 'Activo' }] },
    { nombre: 'Eva Díaz', email: 'eva@biblio.cl', totalPrestamosActivos: 1, prestamos: [{ estado: 'Atrasado' }] },
  ];

  test('los reducers actualizan búsqueda y filtro', () => {
    const store = crearStore();
    store.dispatch(cambiarBusquedaUsuarios('ana'));
    store.dispatch(cambiarFiltroUsuarios('atrasados'));
    expect(store.getState().usuarios).toEqual({ busqueda: 'ana', filtro: 'atrasados' });
  });

  test('filtrarUsuarios combina búsqueda y filtro', () => {
    expect(filtrarUsuarios(lista, { busqueda: '', filtro: 'todos' })).toHaveLength(3);
    expect(filtrarUsuarios(lista, { busqueda: '', filtro: 'conPrestamos' })).toHaveLength(2);
    expect(filtrarUsuarios(lista, { busqueda: '', filtro: 'atrasados' })).toEqual([lista[2]]);
    expect(filtrarUsuarios(lista, { busqueda: 'biblio', filtro: 'todos' })).toEqual([lista[2]]);
    expect(filtrarUsuarios(lista, { busqueda: 'luis', filtro: 'atrasados' })).toEqual([]);
  });
});
