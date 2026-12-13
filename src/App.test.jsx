import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from './test-utils';

describe('Navegación (React Router)', () => {
  test('el menú lleva al catálogo y a usuarios', async () => {
    renderApp('/');
    const nav = screen.getByRole('navigation', { name: 'Principal' });

    await userEvent.click(nav.querySelector('a[href="/libros"]'));
    expect(screen.getByRole('heading', { level: 1, name: 'Catálogo de libros' })).toBeInTheDocument();

    await userEvent.click(nav.querySelector('a[href="/usuarios"]'));
    expect(screen.getByRole('heading', { level: 1, name: 'Usuarios y préstamos' })).toBeInTheDocument();
    await screen.findAllByTestId('usuario-card');
  });

  test('el menú móvil se abre y se cierra al elegir una opción', async () => {
    renderApp('/');
    await userEvent.click(screen.getByRole('button', { name: 'Abrir menú' }));
    const nav = screen.getByRole('navigation', { name: 'Principal' });
    expect(nav).toHaveClass('block');

    await userEvent.click(nav.querySelector('a[href="/libros"]'));
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveAttribute('aria-expanded', 'false');
    await screen.findAllByTestId('grupo-genero');
  });

  test('una ruta inexistente muestra la página 404', async () => {
    renderApp('/no-existe');
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: 'Volver al inicio' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Biblioteca Lecturas para Todos' })).toBeInTheDocument();
    await screen.findByRole('list', { name: 'Indicadores' });
  });
});
