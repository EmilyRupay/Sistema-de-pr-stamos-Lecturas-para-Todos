import { Link } from 'react-router-dom';
import EstadoBadge from './EstadoBadge';
import { formatFecha } from '../utils/format';

// Tabla de préstamos. `modo` indica qué columna mostrar: el libro o el usuario.
export default function TablaPrestamos({ prestamos, modo = 'libro' }) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-stone-200">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-stone-100 text-xs uppercase tracking-wide text-stone-600">
          <tr>
            {modo === 'libro' ? (
              <>
                <th scope="col" className="px-4 py-3">Libro</th>
                <th scope="col" className="px-4 py-3">ISBN</th>
              </>
            ) : (
              <>
                <th scope="col" className="px-4 py-3">Usuario</th>
                <th scope="col" className="px-4 py-3">Tipo</th>
              </>
            )}
            <th scope="col" className="px-4 py-3">Préstamo</th>
            <th scope="col" className="px-4 py-3">Devolución</th>
            <th scope="col" className="px-4 py-3">Estado</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {prestamos.map((p) => (
            <tr key={p.id} data-testid="fila-prestamo">
              {modo === 'libro' ? (
                <>
                  <td className="px-4 py-3">
                    <Link to={`/libros/${p.libro.id}`} className="font-semibold text-emerald-800 hover:underline">
                      {p.libro.titulo}
                    </Link>
                    <p className="text-stone-500">{p.libro.autor}</p>
                  </td>
                  <td className="px-4 py-3 font-mono">{p.libro.isbn}</td>
                </>
              ) : (
                <>
                  <td className="px-4 py-3">
                    <Link to={`/usuarios/${p.usuario.id}`} className="font-semibold text-emerald-800 hover:underline">
                      {p.usuario.nombre}
                    </Link>
                    <p className="text-stone-500">{p.usuario.email}</p>
                  </td>
                  <td className="px-4 py-3">{p.usuario.tipo}</td>
                </>
              )}
              <td className="px-4 py-3">{formatFecha(p.fechaPrestamo)}</td>
              <td className="px-4 py-3">{formatFecha(p.fechaDevolucion)}</td>
              <td className="px-4 py-3"><EstadoBadge estado={p.estado} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
