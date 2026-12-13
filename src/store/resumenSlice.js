import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getResumen } from '../services/api';

// Indicadores generales de la biblioteca (REST /api/resumen)
export const cargarResumen = createAsyncThunk('resumen/cargar', () => getResumen());

const resumenSlice = createSlice({
  name: 'resumen',
  initialState: { datos: null, estado: 'inactivo', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(cargarResumen.pending, (state) => {
        state.estado = 'cargando';
        state.error = null;
      })
      .addCase(cargarResumen.fulfilled, (state, action) => {
        state.estado = 'listo';
        state.datos = action.payload;
      })
      .addCase(cargarResumen.rejected, (state, action) => {
        state.estado = 'error';
        state.error = action.error.message;
      });
  },
});

export default resumenSlice.reducer;
