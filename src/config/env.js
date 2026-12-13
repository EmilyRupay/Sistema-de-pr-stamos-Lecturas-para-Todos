// URLs del backend mock. Se calculan a partir de la ubicación de la app, así funcionan igual
// en desarrollo, en GitHub Pages (cualquier nombre de repositorio) y en Jest.
const base = new URL(import.meta.env.BASE_URL, window.location.href);

export const API_URL = new URL('api', base).href;
export const GRAPHQL_URL = new URL('graphql', base).href;
