import { buildSchema } from 'graphql';
import { usuarios } from './data';
import {
  buscarLibroBase,
  buscarUsuario,
  libroConCopias,
  prestamosActivosDeLibro,
  prestamosDeUsuario,
} from './db';

// Esquema GraphQL del backend mock. MSW recibe la consulta y la ejecuta con graphql-js,
// así el frontend obtiene solo los campos que pide (igual que con un servidor real).
export const schema = buildSchema(`
  type Usuario {
    id: ID!
    nombre: String!
    email: String!
    tipo: String!
    fechaRegistro: String!
    prestamos(soloActivos: Boolean = false): [Prestamo!]!
    totalPrestamosActivos: Int!
  }

  type Libro {
    id: ID!
    titulo: String!
    autor: String!
    isbn: String!
    genero: String!
    anio: Int!
    copiasTotales: Int!
    copiasPrestadas: Int!
    copiasDisponibles: Int!
    prestamosActivos: [Prestamo!]!
  }

  type Prestamo {
    id: ID!
    fechaPrestamo: String!
    fechaDevolucion: String!
    estado: String!
    libro: Libro!
    usuario: Usuario!
  }

  type Query {
    usuarios: [Usuario!]!
    usuario(id: ID!): Usuario
    libro(id: ID!): Libro
  }
`);

// Convierte los registros planos en objetos con campos "resolubles"
const aUsuario = (u) => ({
  ...u,
  prestamos: ({ soloActivos }) =>
    prestamosDeUsuario(u.id)
      .filter((p) => !soloActivos || p.estado !== 'Devuelto')
      .map(aPrestamo),
  totalPrestamosActivos: () => prestamosDeUsuario(u.id).filter((p) => p.estado !== 'Devuelto').length,
});

const aLibro = (l) => ({
  ...libroConCopias(l),
  prestamosActivos: () => prestamosActivosDeLibro(l.id).map(aPrestamo),
});

function aPrestamo(p) {
  return {
    ...p,
    libro: () => aLibro(buscarLibroBase(p.libroId)),
    usuario: () => aUsuario(buscarUsuario(p.usuarioId)),
  };
}

export const rootValue = {
  usuarios: () => usuarios.map(aUsuario),
  usuario: ({ id }) => {
    const u = buscarUsuario(id);
    return u && aUsuario(u);
  },
  libro: ({ id }) => {
    const l = buscarLibroBase(id);
    return l && aLibro(l);
  },
};
