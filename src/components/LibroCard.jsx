import { Link } from 'react-router-dom';
import BarraCopias from './BarraCopias';
import EstadoBadge from './EstadoBadge';
import { formatFecha } from '../utils/format';

export default function LibroCard({ libro }) {
  const { id, titulo, autor, isbn, anio, copiasTotales, copiasPrestadas, copiasDisponibles, prestatarios } = libro;

  return (
    <article
      data-testid="libro-card"
      className="flex flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200 transition hover:shadow-md"
    >
      <h3 className="text-lg font-bold leading-snug text-stone-900">{titulo}</h3>
      <p className="text-stone-600">{autor}</p>
      <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-stone-500">
        <div className="flex gap-1">
          <dt>ISBN:</dt>
          <dd className="font-mono text-stone-700">{isbn}</dd>
        </div>
        <div className="flex gap-1">
          <dt>Año:</dt>
          <dd>{anio}</dd>
        </div>
      </dl>

      <div className="mt-4">
        <BarraCopias prestadas={copiasPrestadas} disponibles={copiasDisponibles} total={copiasTotales} />
      </div>

      <div className="mt-4 flex-1">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-stone-500">Prestado a</h4>
        {prestatarios.length === 0 ? (
          <p className="mt-1 text-sm text-stone-400">Nadie tiene este libro prestado.</p>
        ) : (
          <ul className="mt-1 space-y-1 text-sm">
            {prestatarios.map((p) => (
              <li key={p.prestamoId} className="flex flex-wrap items-center gap-x-2">
                <Link to={`/usuarios/${p.usuarioId}`} className="font-medium text-emerald-800 hover:underline">
                  {p.nombre}
                </Link>
                <span className="text-stone-500">hasta {formatFecha(p.fechaDevolucion)}</span>
                {p.estado === 'Atrasado' && <EstadoBadge estado="Atrasado" />}
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link
        to={`/libros/${id}`}
        className="mt-4 rounded-lg bg-emerald-800 px-4 py-2 text-center font-semibold text-white hover:bg-emerald-900"
      >
        Ver detalle
      </Link>
    </article>
  );
}
