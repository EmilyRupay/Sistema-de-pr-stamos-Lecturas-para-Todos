import { useQuery } from '@apollo/client';
import { useDispatch, useSelector } from 'react-redux';
import { GET_USUARIOS } from '../graphql/queries';
import {
  FILTROS_USUARIO,
  cambiarBusquedaUsuarios,
  cambiarFiltroUsuarios,
  filtrarUsuarios,
} from '../store/usuariosSlice';
import UsuarioCard from '../components/UsuarioCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EstadoVacio from '../components/EstadoVacio';

export default function Usuarios() {
  const dispatch = useDispatch();
  const filtros = useSelector((state) => state.usuarios);
  // Usuarios y sus préstamos activos → GraphQL (Apollo Client)
  const { data, loading, error, refetch } = useQuery(GET_USUARIOS, { notifyOnNetworkStatusChange: true });

  const usuarios = data ? filtrarUsuarios(data.usuarios, filtros) : [];

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <header>
        <h1 className="text-3xl font-extrabold text-stone-900">Usuarios y préstamos</h1>
        <p className="mt-1 text-stone-600">Cada usuario con los libros que tiene prestados y sus fechas de devolución.</p>
      </header>

      <div role="search" className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex-1">
          <span className="mb-1 block text-sm font-semibold text-stone-600">Buscar usuario</span>
          <input
            type="search"
            value={filtros.busqueda}
            onChange={(e) => dispatch(cambiarBusquedaUsuarios(e.target.value))}
            placeholder="Nombre o correo…"
            className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          />
        </label>
        <label>
          <span className="mb-1 block text-sm font-semibold text-stone-600">Mostrar</span>
          <select
            value={filtros.filtro}
            onChange={(e) => dispatch(cambiarFiltroUsuarios(e.target.value))}
            className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 sm:w-64"
          >
            {Object.entries(FILTROS_USUARIO).map(([valor, texto]) => (
              <option key={valor} value={valor}>{texto}</option>
            ))}
          </select>
        </label>
      </div>

      {loading && <Loader texto="Cargando usuarios…" />}
      {error && <ErrorMessage mensaje={error.message} onReintentar={() => refetch()} />}

      {data && !loading && (
        <>
          <p className="mt-6 text-sm text-stone-500" aria-live="polite">
            {usuarios.length} {usuarios.length === 1 ? 'usuario' : 'usuarios'}
          </p>
          {usuarios.length === 0 ? (
            <div className="mt-4">
              <EstadoVacio icono="👤" titulo="No hay usuarios que coincidan">
                <p>Cambia la búsqueda o el filtro.</p>
              </EstadoVacio>
            </div>
          ) : (
            <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {usuarios.map((u) => (
                <UsuarioCard key={u.id} usuario={u} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
