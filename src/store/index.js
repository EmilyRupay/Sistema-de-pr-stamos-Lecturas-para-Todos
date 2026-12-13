import { configureStore } from '@reduxjs/toolkit';
import catalogoReducer from './catalogoSlice';
import resumenReducer from './resumenSlice';
import usuariosReducer from './usuariosSlice';

// Store global de Redux. Se exporta una fábrica para que cada prueba tenga un store nuevo.
export const crearStore = (preloadedState) =>
  configureStore({
    reducer: {
      catalogo: catalogoReducer,
      resumen: resumenReducer,
      usuarios: usuariosReducer,
    },
    preloadedState,
  });

export const store = crearStore();
