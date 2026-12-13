import { createSlice } from '@reduxjs/toolkit';

// Filtros de la vista de usuarios. Los datos llegan por GraphQL (caché de Apollo);
// Redux guarda lo que el usuario eligió para que se mantenga al navegar entre páginas.
export const FILTROS_USUARIO = {
  todos: 'Todos',
  conPrestamos: 'Con préstamos activos',
  atrasados: 'Con préstamos atrasados',
};

const usuariosSlice = createSlice({
  name: 'usuarios',
  initialState: { busqueda: '', filtro: 'todos' },
  reducers: {
    cambiarBusquedaUsuarios: (state, action) => {
      state.busqueda = action.payload;
    },
    cambiarFiltroUsuarios: (state, action) => {
      state.filtro = action.payload;
    },
  },
});

export const { cambiarBusquedaUsuarios, cambiarFiltroUsuarios } = usuariosSlice.actions;
export default usuariosSlice.reducer;

// Aplica búsqueda por nombre/correo y el filtro elegido a la lista de usuarios
export function filtrarUsuarios(lista, { busqueda, filtro }) {
  const q = busqueda.trim().toLowerCase();
  return lista.filter((u) => {
    const coincide = !q || u.nombre.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
    if (!coincide) return false;
    if (filtro === 'conPrestamos') return u.totalPrestamosActivos > 0;
    if (filtro === 'atrasados') return u.prestamos.some((p) => p.estado === 'Atrasado');
    return true;
  });
}
