const estilos = {
  Activo: 'bg-emerald-100 text-emerald-800',
  Atrasado: 'bg-red-100 text-red-800',
  Devuelto: 'bg-stone-200 text-stone-700',
};

// Etiqueta de color según el estado del préstamo
export default function EstadoBadge({ estado }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${estilos[estado]}`}>
      {estado}
    </span>
  );
}
