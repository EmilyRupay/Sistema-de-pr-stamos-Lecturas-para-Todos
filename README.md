# 📚 Lecturas para Todos · Sistema de préstamos de biblioteca

**Evaluación Final Transversal (Semana 9) · Forma B**
Desarrollo Frontend II (PFY2202) · Duoc UC · Emily Rupay

Aplicación web para la biblioteca **"Lecturas para Todos"**. Permite consultar los usuarios con los libros
que tienen prestados y revisar el catálogo por género literario, con las copias prestadas y disponibles de
cada libro y quién las tiene.

🔗 **Repositorio:** `https://github.com/EmilyRupay/NOMBRE-DEL-REPOSITORIO`

---

## Índice

1. [Funcionalidades](#funcionalidades)
2. [Tecnologías](#tecnologías)
3. [Instalación y ejecución](#instalación-y-ejecución)
4. [Arquitectura](#arquitectura)
5. [Backend mock: REST y GraphQL](#backend-mock-rest-y-graphql)
6. [Estado global con Redux](#estado-global-con-redux)
7. [Pruebas unitarias (Jest + RTL)](#pruebas-unitarias-jest--react-testing-library)
8. [Pruebas end-to-end (Cypress)](#pruebas-end-to-end-cypress)
9. [Calidad de código](#calidad-de-código)
10. [Estructura del proyecto](#estructura-del-proyecto)

---

## Funcionalidades

**Sin login:** se entra directo a la página principal. El sistema **solo lista información**: no crea,
modifica ni elimina datos.

| Requerimiento del caso | Dónde se cumple |
|---|---|
| **a. Usuarios y libros prestados:** nombre del usuario, título, autor, ISBN, fecha de préstamo y de devolución | `/usuarios` (cada usuario con sus préstamos activos) y `/usuarios/:id` (historial completo) |
| **b. Filtrar por género con máximo 10 libros por género** | `/libros?genero=...` (el backend limita a 10 por género y avisa si hay más, por ejemplo "10 de 12") |
| Copias prestadas y disponibles de cada libro | Barra de copias en cada tarjeta y en `/libros/:id` |
| Detalles del libro (título, autor, ISBN) | Tarjetas del catálogo y detalle del libro |
| Usuarios que tienen copias prestadas actualmente | "Prestado a" en cada tarjeta y la tabla del detalle del libro |

Además: resumen de la biblioteca en el inicio, búsqueda por título/autor/ISBN, filtro "solo con copias
disponibles", búsqueda de usuarios, filtro de usuarios con préstamos atrasados y página 404.

| Ruta | Vista | Datos |
|---|---|---|
| `/` | Inicio: indicadores y accesos por género | REST |
| `/libros` · `/libros?genero=Novela` | Catálogo por género | REST |
| `/libros/:id` | Detalle del libro y usuarios con copias prestadas | GraphQL |
| `/usuarios` | Usuarios con sus libros prestados | GraphQL |
| `/usuarios/:id` | Ficha e historial de préstamos del usuario | GraphQL |
| `*` | Página no encontrada | — |

## Tecnologías

| Uso | Herramienta |
|---|---|
| Interfaz | React 19, HTML, JavaScript |
| Estilos | **Tailwind CSS 4** (diseño responsivo con `sm:`, `md:` y `lg:`) |
| Navegación | **React Router 7** (`HashRouter`, rutas anidadas, parámetros y query strings) |
| Estado global | **Redux Toolkit + React Redux** (`createSlice`, `createAsyncThunk`, `createSelector`) |
| Backend mock | **Mock Service Worker (MSW 2)**: REST con `http.get` y GraphQL con `graphql.operation` |
| Cliente GraphQL | Apollo Client 3 (`useQuery`) |
| Pruebas unitarias | **Jest 30 + React Testing Library** (MSW con `setupServer`) |
| Pruebas E2E | **Cypress 15** + `@cypress/code-coverage` (cobertura E2E) |
| Calidad | ESLint 9, GitHub Actions |
| Build | Vite 7 |

## Instalación y ejecución

Requisitos: **Node.js 20 o superior** y npm.

```bash
npm install              # Instala dependencias (también descarga Cypress)

npm run dev              # App en http://localhost:3000
npm run lint             # Revisa el código con ESLint
npm test                 # Pruebas unitarias
npm run test:coverage    # Pruebas unitarias + cobertura  → coverage/unit/index.html
npm run e2e              # Levanta la app y corre Cypress + cobertura E2E → coverage/e2e/index.html
npm run e2e:open         # Igual, pero con la interfaz gráfica de Cypress (ideal para el video)
npm run build            # Build de producción en dist/
```

## Arquitectura

```
┌──────────────────────────── Navegador ─────────────────────────────┐
│                                                                    │
│  React Router ──► Páginas ──► Componentes (Tailwind CSS)           │
│                     │   │                                          │
│        Redux Toolkit ◄┘   └► Apollo Client (useQuery)              │
│   (thunks → services/api.js)        │                              │
│              │ fetch REST            │ POST /graphql               │
│              ▼                       ▼                              │
│   ┌────────────── MSW (service worker) ──────────────┐             │
│   │  http.get('/api/...')    graphql.operation(...)  │             │
│   │            └──────► db.js / schema.js ◄──────┘   │             │
│   │                     data.js (datos simulados)    │             │
│   └──────────────────────────────────────────────────┘             │
└────────────────────────────────────────────────────────────────────┘
```

- **REST + Redux** para el catálogo y los indicadores: los *thunks* llaman a `services/api.js` y guardan
  los datos, el estado de carga y los errores en el store.
- **GraphQL + Apollo** para usuarios y detalles, donde conviene pedir datos anidados en una sola consulta
  (usuario → préstamos → libro).
- **Redux** también guarda los filtros (búsqueda, "solo disponibles", filtro de usuarios), así se mantienen
  al navegar entre páginas.
- Los mismos *handlers* de MSW se usan en el navegador (`mocks/browser.js`) y en Jest (`mocks/server.js`).

## Backend mock: REST y GraphQL

### REST

| Método | Endpoint | Respuesta |
|---|---|---|
| GET | `/api/resumen` | Totales: libros, copias, prestadas, disponibles, usuarios, atrasados |
| GET | `/api/generos` | `[{ nombre, totalLibros }]` |
| GET | `/api/libros` | Libros agrupados por género (**máx. 10 por género**) |
| GET | `/api/libros?genero=Fantasía` | Solo ese género (400 si el género no existe) |

Cada libro incluye `titulo`, `autor`, `isbn`, `copiasTotales`, `copiasPrestadas`, `copiasDisponibles` y
`prestatarios` (usuario, fecha de préstamo, fecha de devolución y estado).

### GraphQL (`POST /graphql`)

MSW ejecuta cada consulta con **graphql-js** contra un esquema real (`src/mocks/schema.js`), así el
frontend recibe solo los campos que pidió, igual que con un servidor GraphQL de verdad.

```graphql
type Usuario  { id nombre email tipo fechaRegistro totalPrestamosActivos prestamos(soloActivos: Boolean): [Prestamo!]! }
type Libro    { id titulo autor isbn genero anio copiasTotales copiasPrestadas copiasDisponibles prestamosActivos: [Prestamo!]! }
type Prestamo { id fechaPrestamo fechaDevolucion estado libro: Libro! usuario: Usuario! }

type Query {
  usuarios: [Usuario!]!
  usuario(id: ID!): Usuario
  libro(id: ID!): Libro
}
```

Consultas que usa el frontend (`src/graphql/queries.js`): `GetUsuarios`, `GetUsuario` y `GetLibro`.

**Datos simulados:** 39 libros en 5 géneros (Novela tiene 12, para mostrar el límite de 10), 12 usuarios y
30 préstamos (activos, atrasados y devueltos). Los ISBN y usuarios son ficticios.

## Estado global con Redux

| Slice | Guarda | Acciones |
|---|---|---|
| `catalogo` | géneros, libros por género, género seleccionado, búsqueda, "solo disponibles", estado de carga y error | `cargarGeneros`, `cargarLibros` (thunks REST), `cambiarBusqueda`, `alternarSoloDisponibles`, `limpiarFiltros` |
| `resumen` | indicadores de la biblioteca | `cargarResumen` (thunk REST) |
| `usuarios` | búsqueda y filtro de usuarios | `cambiarBusquedaUsuarios`, `cambiarFiltroUsuarios` |

Los selectores memorizados (`selectGruposFiltrados`, `selectTotalFiltrados`) aplican los filtros sin
volver a llamar a la API.

## Pruebas unitarias (Jest + React Testing Library)

- `jest.config.js`: entorno `jest-fixed-jsdom` (lo necesita MSW 2) y **umbral mínimo de cobertura del 70 %**
  (si baja, `npm run test:coverage` falla).
- `jest.setup.js`: activa `jest-dom` y levanta el servidor MSW. Si una prueba hace una llamada que no está
  simulada, falla.
- `src/test-utils.jsx`: `renderApp(ruta)` monta la app con un store de Redux y una caché de Apollo nuevos.
- Los errores del servidor se simulan en cada prueba con `server.use(...)`.

**65 pruebas en 10 archivos:**

| Archivo | Qué prueba |
|---|---|
| `services/api.test.js` | Endpoints REST, límite de 10 por género, error 400 y errores sin JSON |
| `mocks/backend.test.js` | Reglas del backend (copias nunca negativas) y consultas GraphQL |
| `store/store.test.js` | Thunks, reducers y selectores de Redux (carga, éxito, error y filtros) |
| `components/componentes.test.jsx` | Loader, ErrorMessage, EstadoVacio, EstadoBadge, BarraCopias, LibroCard, TablaPrestamos, UsuarioCard, TarjetaEstadistica |
| `pages/Inicio.test.jsx` | Indicadores, accesos por género, error y reintento |
| `pages/Catalogo.test.jsx` | Máximo 10 por género, filtro por género, copias, prestatarios, búsqueda, disponibles, error |
| `pages/Detalles.test.jsx` | Detalle de libro y de usuario, navegación entre ambos, "no encontrado", errores GraphQL |
| `pages/Usuarios.test.jsx` | Usuarios con préstamos (título, autor, ISBN, fechas), filtros y errores |
| `App.test.jsx` | Navegación, menú móvil y página 404 |
| `utils/format.test.js` | Formato de fechas, plurales e iniciales |

**Cobertura unitaria** (`npm run test:coverage`):

| Statements | Branches | Functions | Lines |
|---|---|---|---|
| **100 %** | **98 %** | **100 %** | **100 %** |

## Pruebas end-to-end (Cypress)

Cypress abre la app real en el navegador (con el backend MSW) y recorre los flujos del usuario.
`npm run e2e` levanta Vite con el código **instrumentado** (`vite-plugin-istanbul`) y
`@cypress/code-coverage` mide qué parte del código se ejecutó durante las pruebas.

**15 pruebas en 4 archivos:**

| Spec | Pruebas |
|---|---|
| `1-inicio-navegacion.cy.js` | Entrar sin login y ver el resumen · Navegar con el menú · Menú móvil · Página 404 |
| `2-catalogo.cy.js` | Máximo 10 libros por género · Filtrar por género · Copias y prestatarios de un libro · Búsqueda y "solo disponibles" |
| `3-libro-detalle.cy.js` | Detalle con usuarios que tienen copias prestadas → ficha del usuario · Libro sin préstamos · Libro inexistente |
| `4-usuarios.cy.js` | Usuarios con título, autor, ISBN y fechas · Búsqueda y filtro de atrasados · Historial del usuario → libro · Usuario inexistente |

**Cobertura E2E** (reporte en `coverage/e2e/index.html`, resumen con `npm run coverage:e2e`):

| Statements | Branches | Functions | Lines |
|---|---|---|---|
| **≈ 93 %** | **≈ 83 %** | **≈ 94 %** | **≈ 93 %** |

## Calidad de código

- **ESLint 9** (`eslint.config.js`): reglas recomendadas de JavaScript, React, React Hooks, Jest y Cypress,
  más reglas del proyecto (`no-console`, `eqeqeq`, `prefer-const`, `no-var`, `curly`, `react/jsx-key`).
- `.vscode/settings.json` corrige automáticamente al guardar.
- **GitHub Actions** (`.github/workflows/calidad.yml`): en cada push corre lint → pruebas unitarias →
  build → pruebas E2E.

## Estructura del proyecto

```
├── .github/workflows/calidad.yml  # Integración continua
├── cypress/
│   ├── e2e/                       # 4 specs, 15 pruebas E2E
│   └── support/                   # Comandos personalizados + cobertura
├── public/mockServiceWorker.js    # Service worker de MSW
├── src/
│   ├── components/                # Componentes con Tailwind (+ pruebas)
│   ├── config/env.js              # URLs del backend
│   ├── graphql/                   # Cliente Apollo y consultas
│   ├── mocks/                     # data.js, db.js, schema.js, handlers.js, browser.js, server.js
│   ├── pages/                     # Vistas (+ pruebas)
│   ├── services/api.js            # Cliente REST
│   ├── store/                     # Redux: store y slices (+ pruebas)
│   ├── utils/format.js
│   ├── App.jsx                    # Rutas
│   ├── main.jsx                   # Providers (Redux, Apollo, Router) + inicio de MSW
│   └── index.css                  # Tailwind
├── cypress.config.js · jest.config.js · jest.setup.js · babel.config.cjs
├── eslint.config.js · vite.config.js · .nycrc.json
└── package.json
```
# Sistema-de-pr-stamos-Lecturas-para-Todos
