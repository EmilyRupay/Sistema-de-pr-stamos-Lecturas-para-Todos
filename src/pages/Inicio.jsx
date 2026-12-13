import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { cargarResumen } from '../store/resumenSlice';
import { cargarGeneros } from '../store/catalogoSlice';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import TarjetaEstadistica from '../components/TarjetaEstadistica';

export default function Inicio() {
  const dispatch = useDispatch();
  const { datos, estado, error } = useSelector((state) => state.resumen);
  const generos = useSelector((state) => state.catalogo.generos);

  // Al entrar se piden los indicadores y los géneros a la API REST
  useEffect(() => {
    dispatch(cargarResumen());
    dispatch(cargarGeneros());
  }, [dispatch]);

  return (
    <>
      <section className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-700 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <p className="font-semibold uppercase tracking-widest text-amber-300">Sistema de préstamos</p>
          <h1 className="mt-2 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
            Biblioteca Lecturas para Todos
          </h1>
          <p className="mt-4 max-w-xl text-lg text-emerald-50">
            Consulta la disponibilidad de cada libro, quién tiene las copias prestadas y el historial de préstamos de
            cada usuario.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/libros" className="rounded-lg bg-amber-400 px-5 py-3 font-bold text-stone-900 hover:bg-amber-300">
              Ver catálogo
            </Link>
            <Link to="/usuarios" className="rounded-lg border border-white/60 px-5 py-3 font-bold hover:bg-white/10">
              Ver usuarios
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10" aria-labelledby="titulo-resumen">
        <h2 id="titulo-resumen" className="text-2xl font-bold text-stone-900">Resumen de la biblioteca</h2>
        {estado === 'cargando' && <Loader texto="Cargando resumen…" />}
        {estado === 'error' && <ErrorMessage mensaje={error} onReintentar={() => dispatch(cargarResumen())} />}
        {datos && estado === 'listo' && (
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Indicadores">
            <TarjetaEstadistica icono="📖" valor={datos.totalLibros} etiqueta="Títulos en el catálogo" />
            <TarjetaEstadistica icono="📚" valor={datos.totalCopias} etiqueta="Copias en total" />
            <TarjetaEstadistica icono="✅" valor={datos.copiasDisponibles} etiqueta="Copias disponibles" />
            <TarjetaEstadistica icono="🤝" valor={datos.copiasPrestadas} etiqueta="Copias prestadas" />
            <TarjetaEstadistica icono="👥" valor={datos.totalUsuarios} etiqueta="Usuarios registrados" />
            <TarjetaEstadistica icono="⏰" valor={datos.prestamosAtrasados} etiqueta="Préstamos atrasados" destacado />
          </ul>
        )}
      </section>

      {generos.length > 0 && (
        <section className="mx-auto max-w-6xl px-4" aria-labelledby="titulo-generos">
          <h2 id="titulo-generos" className="text-2xl font-bold text-stone-900">Explorar por género</h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {generos.map((g) => (
              <li key={g.nombre}>
                <Link
                  to={`/libros?genero=${encodeURIComponent(g.nombre)}`}
                  className="block rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200 hover:ring-emerald-600"
                >
                  <span className="block font-bold text-stone-900">{g.nombre}</span>
                  <span className="text-sm text-stone-500">{g.totalLibros} libros</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
