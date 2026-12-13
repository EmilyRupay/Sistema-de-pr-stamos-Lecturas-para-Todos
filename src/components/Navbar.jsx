import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const enlaces = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/libros', label: 'Catálogo' },
  { to: '/usuarios', label: 'Usuarios' },
];

const claseEnlace = ({ isActive }) =>
  `block rounded-lg px-3 py-2 font-medium transition-colors ${
    isActive ? 'bg-white/15 text-amber-300' : 'text-emerald-50 hover:bg-white/10'
  }`;

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <header className="sticky top-0 z-20 bg-emerald-900 shadow-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-4 py-3">
        <Link to="/" onClick={cerrar} className="flex items-center gap-2 text-lg font-bold text-white">
          <span aria-hidden="true" className="text-2xl">📚</span>
          <span>
            Lecturas <span className="text-amber-300">para Todos</span>
          </span>
        </Link>

        <button
          type="button"
          className="rounded-lg p-2 text-white hover:bg-white/10 md:hidden"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
          aria-controls="menu-principal"
          onClick={() => setAbierto((a) => !a)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeWidth={2} d={abierto ? 'M6 6l12 12M6 18L18 6' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>

        <nav
          id="menu-principal"
          aria-label="Principal"
          className={`${abierto ? 'block' : 'hidden'} w-full md:block md:w-auto`}
        >
          <ul className="mt-3 flex flex-col gap-1 md:mt-0 md:flex-row">
            {enlaces.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className={claseEnlace} onClick={cerrar}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
