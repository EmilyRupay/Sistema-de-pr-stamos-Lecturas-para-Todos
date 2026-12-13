// Formatea "2026-12-15" como "15 dic 2026" (sin desfase de zona horaria)
export function formatFecha(iso) {
  const [anio, mes, dia] = iso.split('-').map(Number);
  return new Date(anio, mes - 1, dia).toLocaleDateString('es-CL', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export const pluralizar = (n, singular, plural = `${singular}s`) => `${n} ${n === 1 ? singular : plural}`;

// Iniciales para el avatar del usuario
export const iniciales = (nombre) =>
  nombre
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
