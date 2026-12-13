import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderApp } from '../test-utils';

describe('Página de inicio', () => {
  test('muestra los indicadores obtenidos por REST', async () => {
    renderApp('/');
    expect(screen.getByRole('heading', { level: 1, name: 'Biblioteca Lecturas para Todos' })).toBeInTheDocument();

    const indicadores = await screen.findByRole('list', { name: 'Indicadores' });
    expect(within(indicadores).getByText('Títulos en el catálogo').previousSibling).toHaveTextContent('39');
    expect(within(indicadores).getByText('Usuarios registrados').previousSibling).toHaveTextContent('12');
    expect(within(indicadores).getByText('Préstamos atrasados').previousSibling).toHaveTextContent('5');
  });

  test('lista los géneros y lleva al catálogo filtrado', async () => {
    renderApp('/');
    await userEvent.click(await screen.findByRole('link', { name: /Poesía/ }));
    expect(await screen.findByRole('heading', { level: 2, name: 'Poesía' })).toBeInTheDocument();
    expect(screen.getAllByTestId('libro-card')).toHaveLength(5);
  });

  test('muestra el error del resumen y permite reintentar', async () => {
    server.use(
      http.get('*/api/resumen', () => HttpResponse.json({ mensaje: 'Servidor en mantención' }, { status: 500 }), {
        once: true,
      })
    );
    renderApp('/');
    expect(await screen.findByRole('alert')).toHaveTextContent('Servidor en mantención');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByRole('list', { name: 'Indicadores' })).toBeInTheDocument();
  });
});
