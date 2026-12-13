import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';
import EstadoVacio from './EstadoVacio';
import EstadoBadge from './EstadoBadge';
import BarraCopias from './BarraCopias';
import LibroCard from './LibroCard';
import TablaPrestamos from './TablaPrestamos';
import UsuarioCard from './UsuarioCard';
import TarjetaEstadistica from './TarjetaEstadistica';
import { renderConRouter } from '../test-utils';

const libro = {
  id: 'nov-01',
  titulo: 'Cien años de soledad',
  autor: 'Gabriel García Márquez',
  isbn: '978-956-001-001-8',
  anio: 1967,
  copiasTotales: 4,
  copiasPrestadas: 1,
  copiasDisponibles: 3,
  prestatarios: [
    { prestamoId: 'P1', usuarioId: 'U003', nombre: 'Valentina Soto', fechaPrestamo: '2026-11-28', fechaDevolucion: '2026-12-12', estado: 'Atrasado' },
  ],
};

const prestamo = {
  id: 'P1',
  fechaPrestamo: '2026-12-01',
  fechaDevolucion: '2026-12-15',
  estado: 'Activo',
  libro: { id: 'nov-01', titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', isbn: '978-956-001-001-8' },
  usuario: { id: 'U001', nombre: 'Camila Rojas', email: 'camila.rojas@correo.cl', tipo: 'Estudiante' },
};

describe('componentes básicos', () => {
  test('Loader muestra el texto recibido o uno por defecto', () => {
    const { rerender } = render(<Loader />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
    rerender(<Loader texto="Cargando libros…" />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando libros…');
  });

  test('ErrorMessage muestra el mensaje y llama a onReintentar', async () => {
    const onReintentar = jest.fn();
    render(<ErrorMessage mensaje="Servidor caído" onReintentar={onReintentar} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Servidor caído');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onReintentar).toHaveBeenCalledTimes(1);
  });

  test('ErrorMessage sin onReintentar no muestra botón', () => {
    render(<ErrorMessage mensaje="Error" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  test('EstadoVacio muestra título y contenido', () => {
    render(<EstadoVacio titulo="Sin datos"><p>Nada que mostrar</p></EstadoVacio>);
    expect(screen.getByRole('heading', { name: 'Sin datos' })).toBeInTheDocument();
    expect(screen.getByText('Nada que mostrar')).toBeInTheDocument();
  });

  test('EstadoBadge usa un color distinto por estado', () => {
    render(<><EstadoBadge estado="Activo" /><EstadoBadge estado="Atrasado" /><EstadoBadge estado="Devuelto" /></>);
    expect(screen.getByText('Activo')).toHaveClass('bg-emerald-100');
    expect(screen.getByText('Atrasado')).toHaveClass('bg-red-100');
    expect(screen.getByText('Devuelto')).toHaveClass('bg-stone-200');
  });

  test('TarjetaEstadistica resalta los valores destacados', () => {
    render(<ul><TarjetaEstadistica icono="⏰" valor={5} etiqueta="Atrasados" destacado /></ul>);
    expect(screen.getByText('5')).toHaveClass('text-red-700');
  });
});

describe('BarraCopias', () => {
  test('muestra disponibles y prestadas en singular y plural', () => {
    const { rerender } = render(<BarraCopias prestadas={1} disponibles={1} total={2} />);
    expect(screen.getByText('1 disponible')).toBeInTheDocument();
    expect(screen.getByText('1 prestada de 2')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '1');

    rerender(<BarraCopias prestadas={3} disponibles={0} total={3} />);
    expect(screen.getByText('0 disponibles')).toHaveClass('text-red-700');
    expect(screen.getByText('3 prestadas de 3')).toBeInTheDocument();
  });

  test('no falla si el total es 0', () => {
    render(<BarraCopias prestadas={0} disponibles={0} total={0} />);
    expect(screen.getByRole('progressbar').firstChild).toHaveStyle({ width: '0%' });
  });
});

describe('LibroCard', () => {
  test('muestra título, autor, ISBN, copias y quién tiene el libro', () => {
    renderConRouter(<LibroCard libro={libro} />);
    expect(screen.getByRole('heading', { name: 'Cien años de soledad' })).toBeInTheDocument();
    expect(screen.getByText('978-956-001-001-8')).toBeInTheDocument();
    expect(screen.getByText('3 disponibles')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Valentina Soto' })).toHaveAttribute('href', '/usuarios/U003');
    expect(screen.getByText('Atrasado')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver detalle' })).toHaveAttribute('href', '/libros/nov-01');
  });

  test('indica cuando nadie tiene el libro prestado', () => {
    renderConRouter(<LibroCard libro={{ ...libro, copiasPrestadas: 0, copiasDisponibles: 4, prestatarios: [] }} />);
    expect(screen.getByText('Nadie tiene este libro prestado.')).toBeInTheDocument();
  });
});

describe('TablaPrestamos', () => {
  test('en modo "libro" muestra título e ISBN', () => {
    renderConRouter(<TablaPrestamos prestamos={[prestamo]} />);
    expect(screen.getByRole('columnheader', { name: 'ISBN' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Cien años de soledad' })).toHaveAttribute('href', '/libros/nov-01');
  });

  test('en modo "usuario" muestra nombre y tipo de usuario', () => {
    renderConRouter(<TablaPrestamos prestamos={[prestamo]} modo="usuario" />);
    const fila = screen.getByTestId('fila-prestamo');
    expect(within(fila).getByRole('link', { name: 'Camila Rojas' })).toHaveAttribute('href', '/usuarios/U001');
    expect(within(fila).getByText('Estudiante')).toBeInTheDocument();
    expect(within(fila).getByText('Activo')).toBeInTheDocument();
  });
});

describe('UsuarioCard', () => {
  const usuario = { id: 'U001', nombre: 'Camila Rojas', email: 'camila.rojas@correo.cl', tipo: 'Estudiante', prestamos: [prestamo] };

  test('muestra al usuario con los datos de sus libros prestados', () => {
    renderConRouter(<UsuarioCard usuario={usuario} />);
    expect(screen.getByText('CR')).toBeInTheDocument();
    expect(screen.getByText('Libros prestados (1)')).toBeInTheDocument();
    expect(screen.getByText('ISBN 978-956-001-001-8')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver historial' })).toHaveAttribute('href', '/usuarios/U001');
  });

  test('indica cuando no tiene préstamos activos', () => {
    renderConRouter(<UsuarioCard usuario={{ ...usuario, prestamos: [] }} />);
    expect(screen.getByText('Sin préstamos activos.')).toBeInTheDocument();
  });
});
