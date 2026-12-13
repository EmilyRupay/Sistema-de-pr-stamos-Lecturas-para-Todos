import { Link } from 'react-router-dom';
import EstadoBadge from './EstadoBadge';
import { formatFecha, iniciales } from '../utils/format';

export default function UsuarioCard({ usuario }) {
  const { id, nombre, email, tipo, prestamos } = usuario;

  return (
    <article data-testid="usuario-card" className="flex flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-emerald-100 font-bold text-emerald-800"
        >
          {iniciales(nombre)}
        </span>
        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold text-stone-900">{nombre}</h3>
          <p className="truncate text-sm text-stone-500">{email}</p>
        </div>
        <span className="ml-auto rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600">{tipo}</span>
      </div>

      <h4 className="mt-4 text-xs font-semibold uppercase tracking-wide text-stone-500">
        Libros prestados ({prestamos.length})
      </h4>
      {prestamos.length === 0 ? (
        <p className="mt-1 flex-1 text-sm text-stone-400">Sin préstamos activos.</p>
      ) : (
        <ul className="mt-2 flex-1 space-y-3">
          {prestamos.map((p) => (
            <li key={p.id} className="rounded-lg bg-stone-50 p-3 text-sm">
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold text-stone-800">{p.libro.titulo}</p>
                <EstadoBadge estado={p.estado} />
              </div>
              <p className="text-stone-600">{p.libro.autor}</p>
              <p className="font-mono text-xs text-stone-500">ISBN {p.libro.isbn}</p>
              <p className="mt-1 text-stone-500">
                {formatFecha(p.fechaPrestamo)} → {formatFecha(p.fechaDevolucion)}
              </p>
            </li>
          ))}
        </ul>
      )}

      <Link
        to={`/usuarios/${id}`}
        className="mt-4 rounded-lg border border-emerald-800 px-4 py-2 text-center font-semibold text-emerald-800 hover:bg-emerald-50"
      >
        Ver historial
      </Link>
    </article>
  );
}
