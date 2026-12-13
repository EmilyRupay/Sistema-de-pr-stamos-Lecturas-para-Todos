import { GENEROS, libros, prestamos, usuarios } from './data';

// "Base de datos" del backend mock: funciones puras que usan los handlers REST y GraphQL.

export const MAX_LIBROS_POR_GENERO = 10;

// Un préstamo ocupa una copia mientras no se haya devuelto
export const estaPrestado = (p) => p.estado === 'Activo' || p.estado === 'Atrasado';

export const buscarUsuario = (id) => usuarios.find((u) => u.id === id) ?? null;
export const buscarLibroBase = (id) => libros.find((l) => l.id === id) ?? null;

// Agrega al libro sus copias prestadas/disponibles y quiénes lo tienen prestado
export function libroConCopias(libro) {
  const activos = prestamos.filter((p) => p.libroId === libro.id && estaPrestado(p));
  return {
    ...libro,
    copiasPrestadas: activos.length,
    copiasDisponibles: libro.copiasTotales - activos.length,
    prestatarios: activos.map((p) => ({
      prestamoId: p.id,
      usuarioId: p.usuarioId,
      nombre: buscarUsuario(p.usuarioId).nombre,
      fechaPrestamo: p.fechaPrestamo,
      fechaDevolucion: p.fechaDevolucion,
      estado: p.estado,
    })),
  };
}

// Libros agrupados por género, con un máximo de 10 por género
export function librosPorGenero(genero) {
  const generos = genero ? GENEROS.filter((g) => g === genero) : GENEROS;
  return generos.map((g) => {
    const delGenero = libros.filter((l) => l.genero === g);
    return {
      genero: g,
      total: delGenero.length,
      libros: delGenero.slice(0, MAX_LIBROS_POR_GENERO).map(libroConCopias),
    };
  });
}

export const listarGeneros = () =>
  GENEROS.map((g) => ({ nombre: g, totalLibros: libros.filter((l) => l.genero === g).length }));

export function resumen() {
  const totalCopias = libros.reduce((acc, l) => acc + l.copiasTotales, 0);
  const prestadas = prestamos.filter(estaPrestado);
  return {
    totalLibros: libros.length,
    totalCopias,
    copiasPrestadas: prestadas.length,
    copiasDisponibles: totalCopias - prestadas.length,
    totalUsuarios: usuarios.length,
    prestamosAtrasados: prestadas.filter((p) => p.estado === 'Atrasado').length,
  };
}

export const prestamosDeUsuario = (usuarioId) => prestamos.filter((p) => p.usuarioId === usuarioId);
export const prestamosActivosDeLibro = (libroId) =>
  prestamos.filter((p) => p.libroId === libroId && estaPrestado(p));
