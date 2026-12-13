import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  alternarSoloDisponibles,
  cambiarBusqueda,
  cargarGeneros,
  cargarLibros,
  limpiarFiltros,
  selectCatalogo,
  selectGruposFiltrados,
  selectTotalFiltrados,
} from '../store/catalogoSlice';
import LibroCard from '../components/LibroCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EstadoVacio from '../components/EstadoVacio';

const claseGenero = (activo) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
    activo ? 'bg-emerald-800 text-white' : 'bg-white text-stone-700 ring-1 ring-stone-300 hover:bg-emerald-50'
  }`;

export default function Catalogo() {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const genero = searchParams.get('genero') ?? '';

  const { generos, estado, error, busqueda, soloDisponibles } = useSelector(selectCatalogo);
  const grupos = useSelector(selectGruposFiltrados);
  const totalFiltrados = useSelector(selectTotalFiltrados);

  // El género viene en la URL (?genero=...). Cada cambio vuelve a consultar la API REST.
  useEffect(() => {
    dispatch(cargarLibros(genero));
  }, [dispatch, genero]);

  useEffect(() => {
    if (generos.length === 0) dispatch(cargarGeneros());
  }, [dispatch, generos.length]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <header>
        <h1 className="text-3xl font-extrabold text-stone-900">Catálogo de libros</h1>
        <p className="mt-1 text-stone-600">
          Filtra por género literario (máximo 10 libros por género) y revisa las copias prestadas y disponibles.
        </p>
      </header>

      <nav aria-label="Géneros" className="mt-6">
        <ul className="flex flex-wrap gap-2">
          <li>
            <Link to="/libros" className={claseGenero(genero === '')} aria-current={genero === '' ? 'page' : undefined}>
              Todos
            </Link>
          </li>
          {generos.map((g) => (
            <li key={g.nombre}>
              <Link
                to={`/libros?genero=${encodeURIComponent(g.nombre)}`}
                className={claseGenero(genero === g.nombre)}
                aria-current={genero === g.nombre ? 'page' : undefined}
              >
                {g.nombre} <span className="opacity-70">({g.totalLibros})</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div role="search" className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex-1">
          <span className="mb-1 block text-sm font-semibold text-stone-600">Buscar</span>
          <input
            type="search"
            value={busqueda}
            onChange={(e) => dispatch(cambiarBusqueda(e.target.value))}
            placeholder="Título, autor o ISBN…"
            className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          />
        </label>
        <label className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 ring-1 ring-stone-300">
          <input
            type="checkbox"
            checked={soloDisponibles}
            onChange={() => dispatch(alternarSoloDisponibles())}
            className="h-4 w-4 accent-emerald-700"
          />
          <span className="text-sm font-medium">Solo con copias disponibles</span>
        </label>
        {(busqueda || soloDisponibles) && (
          <button
            type="button"
            onClick={() => dispatch(limpiarFiltros())}
            className="rounded-lg px-3 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-50"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {estado === 'cargando' && <Loader texto="Cargando libros…" />}
      {estado === 'error' && <ErrorMessage mensaje={error} onReintentar={() => dispatch(cargarLibros(genero))} />}

      {estado === 'listo' && (
        <>
          <p className="mt-6 text-sm text-stone-500" aria-live="polite">
            {totalFiltrados} {totalFiltrados === 1 ? 'libro encontrado' : 'libros encontrados'}
          </p>

          {totalFiltrados === 0 ? (
            <div className="mt-4">
              <EstadoVacio icono="🔍" titulo="No encontramos libros">
                <p>Prueba con otra búsqueda o quita el filtro de disponibilidad.</p>
              </EstadoVacio>
            </div>
          ) : (
            grupos
              .filter((g) => g.libros.length > 0)
              .map((g) => (
                <section key={g.genero} className="mt-8" aria-labelledby={`genero-${g.genero}`} data-testid="grupo-genero">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-2">
                    <h2 id={`genero-${g.genero}`} className="text-2xl font-bold text-stone-900">{g.genero}</h2>
                    {g.total > 10 && (
                      <p className="text-sm text-stone-500">Se muestran los primeros 10 de {g.total} libros</p>
                    )}
                  </div>
                  <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {g.libros.map((l) => (
                      <LibroCard key={l.id} libro={l} />
                    ))}
                  </div>
                </section>
              ))
          )}
        </>
      )}
    </section>
  );
}
