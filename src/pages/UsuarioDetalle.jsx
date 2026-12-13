import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_USUARIO } from '../graphql/queries';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EstadoVacio from '../components/EstadoVacio';
import TablaPrestamos from '../components/TablaPrestamos';
import TarjetaEstadistica from '../components/TarjetaEstadistica';
import { formatFecha, iniciales } from '../utils/format';

export default function UsuarioDetalle() {
  const { id } = useParams();
  // Ficha del usuario e historial completo de préstamos → GraphQL
  const { data, loading, error, refetch } = useQuery(GET_USUARIO, {
    variables: { id },
    notifyOnNetworkStatusChange: true,
  });

  if (loading) return <Loader texto="Cargando usuario…" />;

  if (error) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <ErrorMessage mensaje={error.message} onReintentar={() => refetch()} />
      </div>
    );
  }

  const usuario = data.usuario;
  if (!usuario) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <EstadoVacio icono="👤" titulo="Usuario no encontrado">
          <p>No existe un usuario con el código “{id}”.</p>
          <Link to="/usuarios" className="mt-4 inline-block font-semibold text-emerald-800 hover:underline">
            ← Volver a usuarios
          </Link>
        </EstadoVacio>
      </div>
    );
  }

  const actuales = usuario.prestamos.filter((p) => p.estado !== 'Devuelto');
  const devueltos = usuario.prestamos.filter((p) => p.estado === 'Devuelto');
  const atrasados = actuales.filter((p) => p.estado === 'Atrasado').length;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <nav aria-label="Ruta de navegación" className="text-sm text-stone-500">
        <Link to="/usuarios" className="hover:underline">Usuarios</Link> /{' '}
        <span className="text-stone-700">{usuario.nombre}</span>
      </nav>

      <header className="mt-4 flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200 sm:flex-row sm:items-center">
        <span
          aria-hidden="true"
          className="grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-xl font-bold text-emerald-800"
        >
          {iniciales(usuario.nombre)}
        </span>
        <div>
          <h1 className="text-3xl font-extrabold text-stone-900">{usuario.nombre}</h1>
          <p className="text-stone-600">
            {usuario.email} · {usuario.tipo} · Registrado el {formatFecha(usuario.fechaRegistro)}
          </p>
        </div>
      </header>

      <ul className="mt-6 grid gap-4 sm:grid-cols-3" aria-label="Resumen del usuario">
        <TarjetaEstadistica icono="📖" valor={actuales.length} etiqueta="Préstamos actuales" />
        <TarjetaEstadistica icono="⏰" valor={atrasados} etiqueta="Atrasados" destacado={atrasados > 0} />
        <TarjetaEstadistica icono="↩️" valor={devueltos.length} etiqueta="Devueltos" />
      </ul>

      <section className="mt-8" aria-labelledby="titulo-actuales">
        <h2 id="titulo-actuales" className="mb-3 text-xl font-bold text-stone-900">Libros prestados actualmente</h2>
        {actuales.length === 0 ? (
          <p className="text-stone-500">Este usuario no tiene libros prestados.</p>
        ) : (
          <TablaPrestamos prestamos={actuales} />
        )}
      </section>

      {devueltos.length > 0 && (
        <section className="mt-8" aria-labelledby="titulo-historial">
          <h2 id="titulo-historial" className="mb-3 text-xl font-bold text-stone-900">Historial de devoluciones</h2>
          <TablaPrestamos prestamos={devueltos} />
        </section>
      )}
    </section>
  );
}
