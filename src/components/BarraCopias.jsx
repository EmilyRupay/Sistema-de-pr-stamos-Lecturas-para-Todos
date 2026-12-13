// Barra visual con las copias prestadas y disponibles de un libro
export default function BarraCopias({ prestadas, disponibles, total }) {
  const porcentaje = total ? Math.round((prestadas / total) * 100) : 0;

  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className={disponibles > 0 ? 'font-semibold text-emerald-700' : 'font-semibold text-red-700'}>
          {disponibles} {disponibles === 1 ? 'disponible' : 'disponibles'}
        </span>
        <span className="text-stone-500">
          {prestadas} {prestadas === 1 ? 'prestada' : 'prestadas'} de {total}
        </span>
      </div>
      <div
        className="mt-1 h-2 overflow-hidden rounded-full bg-emerald-100"
        role="progressbar"
        aria-label="Copias prestadas"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={prestadas}
      >
        <div className="h-full rounded-full bg-amber-500" style={{ width: `${porcentaje}%` }} />
      </div>
    </div>
  );
}
