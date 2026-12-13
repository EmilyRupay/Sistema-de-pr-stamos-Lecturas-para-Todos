import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderApp } from '../test-utils';

const tarjetas = () => screen.getAllByTestId('libro-card');

describe('Catálogo de libros (REST + Redux)', () => {
  test('sin filtro muestra todos los géneros con máximo 10 libros cada uno', async () => {
    renderApp('/libros');
    expect(screen.getByRole('status')).toHaveTextContent('Cargando libros…');

    const grupos = await screen.findAllByTestId('grupo-genero');
    expect(grupos).toHaveLength(5);
    expect(within(grupos[0]).getAllByTestId('libro-card')).toHaveLength(10);
    expect(within(grupos[0]).getByText('Se muestran los primeros 10 de 12 libros')).toBeInTheDocument();
    expect(screen.getByText('37 libros encontrados')).toBeInTheDocument();
  });

  test('filtra por género con los botones (cambia la URL y consulta la API)', async () => {
    renderApp('/libros');
    await screen.findAllByTestId('grupo-genero');

    await userEvent.click(screen.getByRole('link', { name: 'Misterio (7)' }));
    await waitFor(() => expect(screen.getAllByTestId('grupo-genero')).toHaveLength(1));
    expect(screen.getByRole('heading', { level: 2, name: 'Misterio' })).toBeInTheDocument();
    expect(tarjetas()).toHaveLength(7);
    expect(screen.getByRole('link', { name: 'Misterio (7)' })).toHaveAttribute('aria-current', 'page');
  });

  test('cada libro muestra copias prestadas/disponibles y sus prestatarios', async () => {
    renderApp('/libros?genero=Ciencia ficción');
    const libro1984 = (await screen.findAllByTestId('libro-card')).find((c) => within(c).queryByText('1984'));
    expect(within(libro1984).getByText('George Orwell')).toBeInTheDocument();
    expect(within(libro1984).getByText('978-956-022-002-8')).toBeInTheDocument();
    expect(within(libro1984).getByText('0 disponibles')).toBeInTheDocument();
    expect(within(libro1984).getByText('3 prestadas de 3')).toBeInTheDocument();
    expect(within(libro1984).getByRole('link', { name: 'Benjamín Silva' })).toBeInTheDocument();
  });

  test('busca por texto, filtra disponibles y limpia los filtros', async () => {
    renderApp('/libros?genero=Ciencia ficción');
    await screen.findAllByTestId('libro-card');

    await userEvent.click(screen.getByRole('checkbox', { name: 'Solo con copias disponibles' }));
    expect(tarjetas()).toHaveLength(6);

    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar' }), 'asimov');
    expect(tarjetas()).toHaveLength(1);
    expect(screen.getByText('1 libro encontrado')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Limpiar filtros' }));
    expect(tarjetas()).toHaveLength(7);
    expect(screen.queryByRole('button', { name: 'Limpiar filtros' })).not.toBeInTheDocument();
  });

  test('muestra un estado vacío si no hay coincidencias', async () => {
    renderApp('/libros?genero=Poesía');
    await screen.findAllByTestId('libro-card');
    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar' }), 'zzz');
    expect(screen.getByRole('heading', { name: 'No encontramos libros' })).toBeInTheDocument();
  });

  test('muestra el error de la API y se recupera al reintentar', async () => {
    server.use(
      http.get('*/api/libros', () => HttpResponse.json({ mensaje: 'Base de datos no disponible' }, { status: 500 }), {
        once: true,
      })
    );
    renderApp('/libros');
    expect(await screen.findByRole('alert')).toHaveTextContent('Base de datos no disponible');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findAllByTestId('grupo-genero')).toHaveLength(5);
  });
});
