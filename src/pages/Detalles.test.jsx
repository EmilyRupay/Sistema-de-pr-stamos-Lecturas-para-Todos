import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderApp } from '../test-utils';

const errorGraphQL = (mensaje) =>
  server.use(graphql.operation(() => HttpResponse.json({ errors: [{ message: mensaje }] }), { once: true }));

describe('Detalle de libro (GraphQL)', () => {
  test('muestra el libro, sus copias y los usuarios que lo tienen prestado', async () => {
    renderApp('/libros/cf-02');
    expect(screen.getByRole('status')).toHaveTextContent('Cargando libro…');

    expect(await screen.findByRole('heading', { level: 1, name: '1984' })).toBeInTheDocument();
    expect(screen.getByText('George Orwell')).toBeInTheDocument();
    expect(screen.getByText('978-956-022-002-8')).toBeInTheDocument();
    expect(screen.getByTestId('copias-totales')).toHaveTextContent('3');
    expect(screen.getByText('0 disponibles')).toBeInTheDocument();

    const filas = screen.getAllByTestId('fila-prestamo');
    expect(filas).toHaveLength(3);
    expect(within(filas[0]).getByText('Benjamín Silva')).toBeInTheDocument();
    expect(within(filas[0]).getByText('Atrasado')).toBeInTheDocument();
  });

  test('indica cuando todas las copias están disponibles', async () => {
    renderApp('/libros/nov-04');
    expect(await screen.findByRole('heading', { name: 'Todas las copias están disponibles' })).toBeInTheDocument();
  });

  test('desde el usuario prestatario se navega a su ficha', async () => {
    renderApp('/libros/cf-02');
    await userEvent.click(await screen.findByRole('link', { name: 'Joaquín Reyes' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Joaquín Reyes' })).toBeInTheDocument();
  });

  test('muestra "no encontrado" si el libro no existe', async () => {
    renderApp('/libros/no-existe');
    expect(await screen.findByRole('heading', { name: 'Libro no encontrado' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '← Volver al catálogo' })).toHaveAttribute('href', '/libros');
  });

  test('muestra el error de GraphQL y permite reintentar', async () => {
    errorGraphQL('GraphQL no disponible');
    renderApp('/libros/fan-01');
    expect(await screen.findByRole('alert')).toHaveTextContent('GraphQL no disponible');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'El Hobbit' })).toBeInTheDocument();
  });
});

describe('Detalle de usuario (GraphQL)', () => {
  test('muestra préstamos actuales, atrasados e historial', async () => {
    renderApp('/usuarios/U001');
    expect(await screen.findByRole('heading', { level: 1, name: 'Camila Rojas' })).toBeInTheDocument();
    expect(screen.getByText(/camila.rojas@correo.cl · Estudiante/)).toBeInTheDocument();

    const resumen = screen.getByRole('list', { name: 'Resumen del usuario' });
    expect(within(resumen).getByText('Préstamos actuales').previousSibling).toHaveTextContent('2');
    expect(within(resumen).getByText('Devueltos').previousSibling).toHaveTextContent('2');

    expect(screen.getByRole('heading', { name: 'Historial de devoluciones' })).toBeInTheDocument();
    expect(screen.getAllByTestId('fila-prestamo')).toHaveLength(4);
  });

  test('resalta los préstamos atrasados', async () => {
    renderApp('/usuarios/U004');
    await screen.findByRole('heading', { level: 1, name: 'Matías González' });
    expect(screen.getByText('Atrasados').previousSibling).toHaveClass('text-red-700');
    expect(screen.queryByRole('heading', { name: 'Historial de devoluciones' })).not.toBeInTheDocument();
  });

  test('desde un préstamo se navega al libro', async () => {
    renderApp('/usuarios/U002');
    await userEvent.click(await screen.findByRole('link', { name: 'Fahrenheit 451' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Fahrenheit 451' })).toBeInTheDocument();
  });

  test('muestra "no encontrado" si el usuario no existe', async () => {
    renderApp('/usuarios/U999');
    expect(await screen.findByRole('heading', { name: 'Usuario no encontrado' })).toBeInTheDocument();
  });

  test('muestra el error de GraphQL y permite reintentar', async () => {
    errorGraphQL('Tiempo de espera agotado');
    renderApp('/usuarios/U003');
    expect(await screen.findByRole('alert')).toHaveTextContent('Tiempo de espera agotado');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Valentina Soto' })).toBeInTheDocument();
  });
});
