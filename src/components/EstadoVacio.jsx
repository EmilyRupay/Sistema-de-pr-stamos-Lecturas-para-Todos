export default function EstadoVacio({ icono = '🗂️', titulo, children }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-stone-300 bg-white px-6 py-12 text-center">
      <span className="text-5xl" aria-hidden="true">{icono}</span>
      <h2 className="mt-3 text-xl font-bold text-stone-800">{titulo}</h2>
      <div className="mt-2 text-stone-500">{children}</div>
    </div>
  );
}
