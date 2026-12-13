import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { getGeneros, getLibros } from '../services/api';

// Estado del catálogo: datos traídos por REST + filtros elegidos por el usuario.

export const cargarGeneros = createAsyncThunk('catalogo/cargarGeneros', () => getGeneros());

// `genero` vacío = todos los géneros (cada uno con máximo 10 libros)
export const cargarLibros = createAsyncThunk('catalogo/cargarLibros', (genero = '') => getLibros(genero));

const initialState = {
  generos: [],
  grupos: [],
  generoSeleccionado: '',
  busqueda: '',
  soloDisponibles: false,
  estado: 'inactivo', // inactivo | cargando | listo | error
  error: null,
};

const catalogoSlice = createSlice({
  name: 'catalogo',
  initialState,
  reducers: {
    cambiarBusqueda: (state, action) => {
      state.busqueda = action.payload;
    },
    alternarSoloDisponibles: (state) => {
      state.soloDisponibles = !state.soloDisponibles;
    },
    limpiarFiltros: (state) => {
      state.busqueda = '';
      state.soloDisponibles = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarGeneros.fulfilled, (state, action) => {
        state.generos = action.payload;
      })
      .addCase(cargarLibros.pending, (state, action) => {
        state.estado = 'cargando';
        state.error = null;
        state.generoSeleccionado = action.meta.arg ?? '';
      })
      .addCase(cargarLibros.fulfilled, (state, action) => {
        state.estado = 'listo';
        state.grupos = action.payload;
      })
      .addCase(cargarLibros.rejected, (state, action) => {
        state.estado = 'error';
        state.error = action.error.message;
        state.grupos = [];
      });
  },
});

export const { cambiarBusqueda, alternarSoloDisponibles, limpiarFiltros } = catalogoSlice.actions;
export default catalogoSlice.reducer;

// ── Selectores ──
export const selectCatalogo = (state) => state.catalogo;

// Aplica búsqueda (título, autor o ISBN) y "solo disponibles" sobre cada grupo de género
export const selectGruposFiltrados = createSelector([selectCatalogo], ({ grupos, busqueda, soloDisponibles }) => {
  const q = busqueda.trim().toLowerCase();
  return grupos.map((grupo) => ({
    ...grupo,
    libros: grupo.libros.filter(
      (l) =>
        (!soloDisponibles || l.copiasDisponibles > 0) &&
        (!q || [l.titulo, l.autor, l.isbn].some((t) => t.toLowerCase().includes(q)))
    ),
  }));
});

export const selectTotalFiltrados = createSelector([selectGruposFiltrados], (grupos) =>
  grupos.reduce((acc, g) => acc + g.libros.length, 0)
);
