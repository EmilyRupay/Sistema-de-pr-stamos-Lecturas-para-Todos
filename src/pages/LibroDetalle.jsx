import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_LIBRO } from '../graphql/queries';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EstadoVacio from '../components/EstadoVacio';
import BarraCopias from '../components/BarraCopias';
import TablaPrestamos from '../components/TablaPrestamos';

export default function LibroDetalle() {
  const { id } = useParams();
  // El detalle del libro y sus préstamos activos se consultan por GraphQL
  const { data, loading, error, refetch } = useQuery(GET_LIBRO, {
    variables: { id },
    notifyOnNetworkStatusChange: true,
  });

  if (loading) return <Loader texto="Cargando libro…" />;

  if (error) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <ErrorMessage mensaje={error.message} onReintentar={() => refetch()} />
      </div>
    );
  }

  const libro = data.libro;
  if (!libro) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <EstadoVacio icono="📕" titulo="Libro no encontrado">
          <p>No existe un libro con el código “{id}”.</p>
          <Link to="/libros" className="mt-4 inline-block font-semibold text-emerald-800 hover:underline">
            ← Volver al catálogo
          </Link>
        </EstadoVacio>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <nav aria-label="Ruta de navegación" className="text-sm text-stone-500">
        <Link to="/libros" className="hover:underline">Catálogo</Link> /{' '}
        <Link to={`/libros?genero=${encodeURIComponent(libro.genero)}`} className="hover:underline">
          {libro.genero}
        </Link>{' '}
        / <span className="text-stone-700">{libro.titulo}</span>
      </nav>

      <div className="mt-4 grid gap-6 lg:grid-cols-3">
        <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200 lg:col-span-1">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">{libro.genero}</span>
          <h1 className="mt-3 text-3xl font-extrabold text-stone-900">{libro.titulo}</h1>
          <p className="text-lg text-stone-600">{libro.autor}</p>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-4 border-b border-stone-100 pb-2">
              <dt className="text-stone-500">ISBN</dt>
              <dd className="font-mono">{libro.isbn}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-stone-100 pb-2">
              <dt className="text-stone-500">Año</dt>
              <dd>{libro.anio}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-stone-100 pb-2">
              <dt className="text-stone-500">Copias totales</dt>
              <dd data-testid="copias-totales">{libro.copiasTotales}</dd>
            </div>
          </dl>
          <div className="mt-5">
            <BarraCopias
              prestadas={libro.copiasPrestadas}
              disponibles={libro.copiasDisponibles}
              total={libro.copiasTotales}
            />
          </div>
        </article>

        <section className="lg:col-span-2" aria-labelledby="titulo-prestamos">
          <h2 id="titulo-prestamos" className="mb-3 text-xl font-bold text-stone-900">
            Usuarios con copias prestadas
          </h2>
          {libro.prestamosActivos.length === 0 ? (
            <EstadoVacio icono="✅" titulo="Todas las copias están disponibles">
              <p>Nadie tiene este libro prestado en este momento.</p>
            </EstadoVacio>
          ) : (
            <TablaPrestamos prestamos={libro.prestamosActivos} modo="usuario" />
          )}
        </section>
      </div>
    </section>
  );
}
