import { gql } from '@apollo/client';

// Usuarios con los libros que tienen prestados actualmente
export const GET_USUARIOS = gql`
  query GetUsuarios {
    usuarios {
      id
      nombre
      email
      tipo
      totalPrestamosActivos
      prestamos(soloActivos: true) {
        id
        fechaPrestamo
        fechaDevolucion
        estado
        libro {
          id
          titulo
          autor
          isbn
        }
      }
    }
  }
`;

// Ficha de un usuario con todo su historial de préstamos
export const GET_USUARIO = gql`
  query GetUsuario($id: ID!) {
    usuario(id: $id) {
      id
      nombre
      email
      tipo
      fechaRegistro
      prestamos {
        id
        fechaPrestamo
        fechaDevolucion
        estado
        libro {
          id
          titulo
          autor
          isbn
          genero
        }
      }
    }
  }
`;

// Detalle de un libro: copias y usuarios que lo tienen prestado
export const GET_LIBRO = gql`
  query GetLibro($id: ID!) {
    libro(id: $id) {
      id
      titulo
      autor
      isbn
      genero
      anio
      copiasTotales
      copiasPrestadas
      copiasDisponibles
      prestamosActivos {
        id
        fechaPrestamo
        fechaDevolucion
        estado
        usuario {
          id
          nombre
          email
          tipo
        }
      }
    }
  }
`;
