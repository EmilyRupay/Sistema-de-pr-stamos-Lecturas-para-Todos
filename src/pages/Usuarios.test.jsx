import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderApp } from '../test-utils';

describe('Usuarios y sus préstamos (GraphQL + Redux)', () => {
  test('lista los usuarios con los libros que tienen prestados', async () => {
    renderApp('/usuarios');
    const tarjetas = await screen.findAllByTestId('usuario-card');
    expect(tarjetas).toHaveLength(12);

    const valentina = tarjetas.find((t) => within(t).queryByText('Valentina Soto'));
    expect(within(valentina).getByText('Libros prestados (3)')).toBeInTheDocument();
    expect(within(valentina).getByText('El Hobbit')).toBeInTheDocument();
    expect(within(valentina).getByText('ISBN 978-956-013-001-3')).toBeInTheDocument();
    expect(within(valentina).getByText(/4 dic 2026 → 18 dic 2026/)).toBeInTheDocument();
  });

  test('filtra por nombre y por usuarios con préstamos atrasados', async () => {
    const { store } = renderApp('/usuarios');
    await screen.findAllByTestId('usuario-card');

    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Mostrar' }), 'atrasados');
    expect(screen.getAllByTestId('usuario-card')).toHaveLength(5);
    expect(store.getState().usuarios.filtro).toBe('atrasados');

    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar usuario' }), 'lucas');
    expect(screen.getAllByTestId('usuario-card')).toHaveLength(1);
    expect(screen.getByText('1 usuario')).toBeInTheDocument();
  });

  test('muestra un estado vacío si nadie coincide', async () => {
    renderApp('/usuarios');
    await screen.findAllByTestId('usuario-card');
    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar usuario' }), 'nadie');
    expect(screen.getByRole('heading', { name: 'No hay usuarios que coincidan' })).toBeInTheDocument();
  });

  test('muestra el error y permite reintentar', async () => {
    server.use(
      graphql.operation(() => HttpResponse.json({ errors: [{ message: 'Servicio caído' }] }), { once: true })
    );
    renderApp('/usuarios');
    expect(await screen.findByRole('alert')).toHaveTextContent('Servicio caído');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findAllByTestId('usuario-card')).toHaveLength(12);
  });
});
