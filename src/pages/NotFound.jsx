import { Link } from 'react-router-dom';
import EstadoVacio from '../components/EstadoVacio';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <EstadoVacio icono="🧭" titulo="Página no encontrada">
        <p>La ruta que buscas no existe.</p>
        <Link
          to="/"
          className="mt-4 inline-block rounded-lg bg-emerald-800 px-4 py-2 font-semibold text-white hover:bg-emerald-900"
        >
          Volver al inicio
        </Link>
      </EstadoVacio>
    </section>
  );
}
