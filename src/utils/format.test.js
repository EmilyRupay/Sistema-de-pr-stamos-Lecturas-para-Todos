import { formatFecha, iniciales, pluralizar } from './format';

describe('utilidades de formato', () => {
  test('formatFecha muestra día, mes abreviado y año en español', () => {
    expect(formatFecha('2026-12-15')).toMatch(/15.*dic.*2026/);
  });

  test('pluralizar usa singular o plural', () => {
    expect(pluralizar(1, 'libro')).toBe('1 libro');
    expect(pluralizar(4, 'libro')).toBe('4 libros');
    expect(pluralizar(2, 'préstamo', 'préstamos')).toBe('2 préstamos');
  });

  test('iniciales toma la primera letra de las dos primeras palabras', () => {
    expect(iniciales('Camila Rojas')).toBe('CR');
    expect(iniciales('ana maría pérez')).toBe('AM');
  });
});
