export default function TarjetaEstadistica({ icono, valor, etiqueta, destacado = false }) {
  return (
    <li
      className={`flex items-center gap-4 rounded-2xl p-5 shadow-sm ring-1 ${
        destacado ? 'bg-red-50 ring-red-200' : 'bg-white ring-stone-200'
      }`}
    >
      <span className="text-3xl" aria-hidden="true">{icono}</span>
      <div>
        <p className={`text-2xl font-bold ${destacado ? 'text-red-700' : 'text-stone-900'}`}>{valor}</p>
        <p className="text-sm text-stone-500">{etiqueta}</p>
      </div>
    </li>
  );
}
