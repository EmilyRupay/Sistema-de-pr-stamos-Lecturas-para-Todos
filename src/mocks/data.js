// Datos simulados del backend de la biblioteca "Lecturas para Todos".
// Todo es ficticio (ISBN, usuarios y préstamos) y solo se usa para el backend mock.

export const GENEROS = ['Novela', 'Fantasía', 'Ciencia ficción', 'Misterio', 'Poesía'];

// Cada libro indica cuántas copias tiene la biblioteca en total.
export const libros = [
  { id: 'nov-01', titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', isbn: '978-956-001-001-8', genero: 'Novela', anio: 1967, copiasTotales: 4 },
  { id: 'nov-02', titulo: 'La casa de los espíritus', autor: 'Isabel Allende', isbn: '978-956-002-002-4', genero: 'Novela', anio: 1982, copiasTotales: 3 },
  { id: 'nov-03', titulo: 'Rayuela', autor: 'Julio Cortázar', isbn: '978-956-003-003-0', genero: 'Novela', anio: 1963, copiasTotales: 2 },
  { id: 'nov-04', titulo: 'Pedro Páramo', autor: 'Juan Rulfo', isbn: '978-956-004-004-6', genero: 'Novela', anio: 1955, copiasTotales: 2 },
  { id: 'nov-05', titulo: 'El túnel', autor: 'Ernesto Sabato', isbn: '978-956-005-005-2', genero: 'Novela', anio: 1948, copiasTotales: 2 },
  { id: 'nov-06', titulo: 'Los detectives salvajes', autor: 'Roberto Bolaño', isbn: '978-956-006-006-8', genero: 'Novela', anio: 1998, copiasTotales: 2 },
  { id: 'nov-07', titulo: 'Crónica de una muerte anunciada', autor: 'Gabriel García Márquez', isbn: '978-956-007-007-4', genero: 'Novela', anio: 1981, copiasTotales: 3 },
  { id: 'nov-08', titulo: 'La tregua', autor: 'Mario Benedetti', isbn: '978-956-008-008-0', genero: 'Novela', anio: 1960, copiasTotales: 2 },
  { id: 'nov-09', titulo: 'Hijo de ladrón', autor: 'Manuel Rojas', isbn: '978-956-009-009-6', genero: 'Novela', anio: 1951, copiasTotales: 2 },
  { id: 'nov-10', titulo: 'Martín Rivas', autor: 'Alberto Blest Gana', isbn: '978-956-010-010-8', genero: 'Novela', anio: 1862, copiasTotales: 3 },
  { id: 'nov-11', titulo: 'El amor en los tiempos del cólera', autor: 'Gabriel García Márquez', isbn: '978-956-011-011-4', genero: 'Novela', anio: 1985, copiasTotales: 2 },
  { id: 'nov-12', titulo: 'Eva Luna', autor: 'Isabel Allende', isbn: '978-956-012-012-0', genero: 'Novela', anio: 1987, copiasTotales: 2 },
  { id: 'fan-01', titulo: 'El Hobbit', autor: 'J. R. R. Tolkien', isbn: '978-956-013-001-3', genero: 'Fantasía', anio: 1937, copiasTotales: 3 },
  { id: 'fan-02', titulo: 'La comunidad del anillo', autor: 'J. R. R. Tolkien', isbn: '978-956-014-002-9', genero: 'Fantasía', anio: 1954, copiasTotales: 2 },
  { id: 'fan-03', titulo: 'Harry Potter y la piedra filosofal', autor: 'J. K. Rowling', isbn: '978-956-015-003-5', genero: 'Fantasía', anio: 1997, copiasTotales: 4 },
  { id: 'fan-04', titulo: 'La historia interminable', autor: 'Michael Ende', isbn: '978-956-016-004-1', genero: 'Fantasía', anio: 1979, copiasTotales: 2 },
  { id: 'fan-05', titulo: 'Un mago de Terramar', autor: 'Ursula K. Le Guin', isbn: '978-956-017-005-7', genero: 'Fantasía', anio: 1968, copiasTotales: 1 },
  { id: 'fan-06', titulo: 'El nombre del viento', autor: 'Patrick Rothfuss', isbn: '978-956-018-006-3', genero: 'Fantasía', anio: 2007, copiasTotales: 2 },
  { id: 'fan-07', titulo: 'Las crónicas de Narnia', autor: 'C. S. Lewis', isbn: '978-956-019-007-9', genero: 'Fantasía', anio: 1950, copiasTotales: 2 },
  { id: 'fan-08', titulo: 'Momo', autor: 'Michael Ende', isbn: '978-956-020-008-2', genero: 'Fantasía', anio: 1973, copiasTotales: 2 },
  { id: 'cf-01', titulo: 'Fahrenheit 451', autor: 'Ray Bradbury', isbn: '978-956-021-001-2', genero: 'Ciencia ficción', anio: 1953, copiasTotales: 3 },
  { id: 'cf-02', titulo: '1984', autor: 'George Orwell', isbn: '978-956-022-002-8', genero: 'Ciencia ficción', anio: 1949, copiasTotales: 3 },
  { id: 'cf-03', titulo: 'Un mundo feliz', autor: 'Aldous Huxley', isbn: '978-956-023-003-4', genero: 'Ciencia ficción', anio: 1932, copiasTotales: 2 },
  { id: 'cf-04', titulo: 'Fundación', autor: 'Isaac Asimov', isbn: '978-956-024-004-0', genero: 'Ciencia ficción', anio: 1951, copiasTotales: 2 },
  { id: 'cf-05', titulo: 'Dune', autor: 'Frank Herbert', isbn: '978-956-025-005-6', genero: 'Ciencia ficción', anio: 1965, copiasTotales: 2 },
  { id: 'cf-06', titulo: 'Crónicas marcianas', autor: 'Ray Bradbury', isbn: '978-956-026-006-2', genero: 'Ciencia ficción', anio: 1950, copiasTotales: 2 },
  { id: 'cf-07', titulo: 'La mano izquierda de la oscuridad', autor: 'Ursula K. Le Guin', isbn: '978-956-027-007-8', genero: 'Ciencia ficción', anio: 1969, copiasTotales: 1 },
  { id: 'mis-01', titulo: 'Diez negritos', autor: 'Agatha Christie', isbn: '978-956-028-001-5', genero: 'Misterio', anio: 1939, copiasTotales: 3 },
  { id: 'mis-02', titulo: 'Asesinato en el Orient Express', autor: 'Agatha Christie', isbn: '978-956-029-002-1', genero: 'Misterio', anio: 1934, copiasTotales: 2 },
  { id: 'mis-03', titulo: 'El sabueso de los Baskerville', autor: 'Arthur Conan Doyle', isbn: '978-956-030-003-4', genero: 'Misterio', anio: 1902, copiasTotales: 2 },
  { id: 'mis-04', titulo: 'El nombre de la rosa', autor: 'Umberto Eco', isbn: '978-956-031-004-0', genero: 'Misterio', anio: 1980, copiasTotales: 2 },
  { id: 'mis-05', titulo: 'La sombra del viento', autor: 'Carlos Ruiz Zafón', isbn: '978-956-032-005-6', genero: 'Misterio', anio: 2001, copiasTotales: 3 },
  { id: 'mis-06', titulo: 'El halcón maltés', autor: 'Dashiell Hammett', isbn: '978-956-033-006-2', genero: 'Misterio', anio: 1930, copiasTotales: 1 },
  { id: 'mis-07', titulo: 'Los crímenes de la calle Morgue', autor: 'Edgar Allan Poe', isbn: '978-956-034-007-8', genero: 'Misterio', anio: 1841, copiasTotales: 1 },
  { id: 'poe-01', titulo: 'Veinte poemas de amor y una canción desesperada', autor: 'Pablo Neruda', isbn: '978-956-035-001-5', genero: 'Poesía', anio: 1924, copiasTotales: 3 },
  { id: 'poe-02', titulo: 'Desolación', autor: 'Gabriela Mistral', isbn: '978-956-036-002-1', genero: 'Poesía', anio: 1922, copiasTotales: 2 },
  { id: 'poe-03', titulo: 'Altazor', autor: 'Vicente Huidobro', isbn: '978-956-037-003-7', genero: 'Poesía', anio: 1931, copiasTotales: 1 },
  { id: 'poe-04', titulo: 'Poemas y antipoemas', autor: 'Nicanor Parra', isbn: '978-956-038-004-3', genero: 'Poesía', anio: 1954, copiasTotales: 2 },
  { id: 'poe-05', titulo: 'Residencia en la tierra', autor: 'Pablo Neruda', isbn: '978-956-039-005-9', genero: 'Poesía', anio: 1935, copiasTotales: 1 }
];

// Usuarios registrados (no hay login: solo se consultan).
export const usuarios = [
  { id: 'U001', nombre: 'Camila Rojas', email: 'camila.rojas@correo.cl', tipo: 'Estudiante', fechaRegistro: '2025-02-11' },
  { id: 'U002', nombre: 'Diego Muñoz', email: 'diego.munoz@correo.cl', tipo: 'Docente', fechaRegistro: '2026-03-12' },
  { id: 'U003', nombre: 'Valentina Soto', email: 'valentina.soto@correo.cl', tipo: 'Estudiante', fechaRegistro: '2024-04-13' },
  { id: 'U004', nombre: 'Matías González', email: 'matias.gonzalez@correo.cl', tipo: 'Comunidad', fechaRegistro: '2025-05-14' },
  { id: 'U005', nombre: 'Isidora Pérez', email: 'isidora.perez@correo.cl', tipo: 'Estudiante', fechaRegistro: '2026-06-15' },
  { id: 'U006', nombre: 'Benjamín Silva', email: 'benjamin.silva@correo.cl', tipo: 'Docente', fechaRegistro: '2024-07-16' },
  { id: 'U007', nombre: 'Florencia Díaz', email: 'florencia.diaz@correo.cl', tipo: 'Comunidad', fechaRegistro: '2025-08-17' },
  { id: 'U008', nombre: 'Tomás Contreras', email: 'tomas.contreras@correo.cl', tipo: 'Estudiante', fechaRegistro: '2026-09-18' },
  { id: 'U009', nombre: 'Antonia Fuentes', email: 'antonia.fuentes@correo.cl', tipo: 'Estudiante', fechaRegistro: '2024-01-10' },
  { id: 'U010', nombre: 'Joaquín Reyes', email: 'joaquin.reyes@correo.cl', tipo: 'Comunidad', fechaRegistro: '2025-02-11' },
  { id: 'U011', nombre: 'Martina Vargas', email: 'martina.vargas@correo.cl', tipo: 'Docente', fechaRegistro: '2026-03-12' },
  { id: 'U012', nombre: 'Lucas Herrera', email: 'lucas.herrera@correo.cl', tipo: 'Estudiante', fechaRegistro: '2024-04-13' }
];

// Préstamos: estado 'Activo' o 'Atrasado' = copia prestada actualmente; 'Devuelto' = historial.
export const prestamos = [
  { id: 'P001', libroId: 'nov-01', usuarioId: 'U001', fechaPrestamo: '2026-12-01', fechaDevolucion: '2026-12-15', estado: 'Activo' },
  { id: 'P002', libroId: 'nov-01', usuarioId: 'U003', fechaPrestamo: '2026-11-28', fechaDevolucion: '2026-12-12', estado: 'Atrasado' },
  { id: 'P003', libroId: 'nov-01', usuarioId: 'U005', fechaPrestamo: '2026-12-05', fechaDevolucion: '2026-12-19', estado: 'Activo' },
  { id: 'P004', libroId: 'nov-02', usuarioId: 'U002', fechaPrestamo: '2026-12-02', fechaDevolucion: '2026-12-16', estado: 'Activo' },
  { id: 'P005', libroId: 'nov-03', usuarioId: 'U004', fechaPrestamo: '2026-11-20', fechaDevolucion: '2026-12-04', estado: 'Atrasado' },
  { id: 'P006', libroId: 'nov-03', usuarioId: 'U008', fechaPrestamo: '2026-12-03', fechaDevolucion: '2026-12-17', estado: 'Activo' },
  { id: 'P007', libroId: 'nov-07', usuarioId: 'U001', fechaPrestamo: '2026-10-01', fechaDevolucion: '2026-10-15', estado: 'Devuelto' },
  { id: 'P008', libroId: 'nov-09', usuarioId: 'U006', fechaPrestamo: '2026-12-06', fechaDevolucion: '2026-12-20', estado: 'Activo' },
  { id: 'P009', libroId: 'nov-11', usuarioId: 'U009', fechaPrestamo: '2026-12-08', fechaDevolucion: '2026-12-22', estado: 'Activo' },
  { id: 'P010', libroId: 'fan-01', usuarioId: 'U003', fechaPrestamo: '2026-12-04', fechaDevolucion: '2026-12-18', estado: 'Activo' },
  { id: 'P011', libroId: 'fan-01', usuarioId: 'U008', fechaPrestamo: '2026-12-09', fechaDevolucion: '2026-12-23', estado: 'Activo' },
  { id: 'P012', libroId: 'fan-03', usuarioId: 'U005', fechaPrestamo: '2026-12-01', fechaDevolucion: '2026-12-15', estado: 'Activo' },
  { id: 'P013', libroId: 'fan-03', usuarioId: 'U012', fechaPrestamo: '2026-11-25', fechaDevolucion: '2026-12-09', estado: 'Atrasado' },
  { id: 'P014', libroId: 'fan-05', usuarioId: 'U011', fechaPrestamo: '2026-12-02', fechaDevolucion: '2026-12-16', estado: 'Activo' },
  { id: 'P015', libroId: 'fan-06', usuarioId: 'U001', fechaPrestamo: '2026-09-10', fechaDevolucion: '2026-09-24', estado: 'Devuelto' },
  { id: 'P016', libroId: 'fan-08', usuarioId: 'U009', fechaPrestamo: '2026-12-07', fechaDevolucion: '2026-12-21', estado: 'Activo' },
  { id: 'P017', libroId: 'cf-01', usuarioId: 'U002', fechaPrestamo: '2026-12-03', fechaDevolucion: '2026-12-17', estado: 'Activo' },
  { id: 'P018', libroId: 'cf-02', usuarioId: 'U006', fechaPrestamo: '2026-11-15', fechaDevolucion: '2026-11-29', estado: 'Atrasado' },
  { id: 'P019', libroId: 'cf-02', usuarioId: 'U010', fechaPrestamo: '2026-12-05', fechaDevolucion: '2026-12-19', estado: 'Activo' },
  { id: 'P020', libroId: 'cf-02', usuarioId: 'U004', fechaPrestamo: '2026-12-10', fechaDevolucion: '2026-12-24', estado: 'Activo' },
  { id: 'P021', libroId: 'cf-04', usuarioId: 'U012', fechaPrestamo: '2026-08-12', fechaDevolucion: '2026-08-26', estado: 'Devuelto' },
  { id: 'P022', libroId: 'cf-05', usuarioId: 'U008', fechaPrestamo: '2026-12-08', fechaDevolucion: '2026-12-22', estado: 'Activo' },
  { id: 'P023', libroId: 'mis-01', usuarioId: 'U007', fechaPrestamo: '2026-12-01', fechaDevolucion: '2026-12-15', estado: 'Activo' },
  { id: 'P024', libroId: 'mis-05', usuarioId: 'U003', fechaPrestamo: '2026-12-06', fechaDevolucion: '2026-12-20', estado: 'Activo' },
  { id: 'P025', libroId: 'mis-05', usuarioId: 'U011', fechaPrestamo: '2026-11-10', fechaDevolucion: '2026-11-24', estado: 'Devuelto' },
  { id: 'P026', libroId: 'mis-06', usuarioId: 'U010', fechaPrestamo: '2026-11-30', fechaDevolucion: '2026-12-14', estado: 'Activo' },
  { id: 'P027', libroId: 'poe-01', usuarioId: 'U005', fechaPrestamo: '2026-12-02', fechaDevolucion: '2026-12-16', estado: 'Activo' },
  { id: 'P028', libroId: 'poe-02', usuarioId: 'U009', fechaPrestamo: '2026-11-18', fechaDevolucion: '2026-12-02', estado: 'Atrasado' },
  { id: 'P029', libroId: 'poe-03', usuarioId: 'U001', fechaPrestamo: '2026-12-10', fechaDevolucion: '2026-12-24', estado: 'Activo' },
  { id: 'P030', libroId: 'poe-04', usuarioId: 'U007', fechaPrestamo: '2026-07-01', fechaDevolucion: '2026-07-15', estado: 'Devuelto' }
];
