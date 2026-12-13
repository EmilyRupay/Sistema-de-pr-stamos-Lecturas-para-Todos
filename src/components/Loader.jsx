export default function Loader({ texto = 'Cargando…' }) {
  return (
    <div role="status" aria-live="polite" className="flex items-center justify-center gap-3 py-12 text-stone-500">
      <span
        aria-hidden="true"
        className="h-6 w-6 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-700"
      />
      <span>{texto}</span>
    </div>
  );
}
