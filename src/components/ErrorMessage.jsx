export default function ErrorMessage({ mensaje, onReintentar }) {
  return (
    <div
      role="alert"
      className="my-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800 sm:flex-row sm:items-center sm:justify-between"
    >
      <p>
        <strong>Ups, algo salió mal.</strong> {mensaje}
      </p>
      {onReintentar && (
        <button
          type="button"
          onClick={onReintentar}
          className="rounded-lg border border-red-300 bg-white px-4 py-2 font-semibold hover:bg-red-100"
        >
          Reintentar
        </button>
      )}
    </div>
  );
}
