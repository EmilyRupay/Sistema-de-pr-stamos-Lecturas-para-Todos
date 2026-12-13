import { API_URL } from '../config/env';

// Cliente REST del backend mock.
async function request(path) {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) {
    let mensaje = `Error ${res.status} al consultar el servidor`;
    try {
      const body = await res.json();
      if (body?.mensaje) mensaje = body.mensaje;
    } catch {
      // La respuesta no trae JSON: se usa el mensaje genérico
    }
    throw new Error(mensaje);
  }
  return res.json();
}

export const getResumen = () => request('/resumen');
export const getGeneros = () => request('/generos');
export const getLibros = (genero) =>
  request(genero ? `/libros?genero=${encodeURIComponent(genero)}` : '/libros');
