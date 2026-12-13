import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Inicio from './pages/Inicio';
import Catalogo from './pages/Catalogo';
import LibroDetalle from './pages/LibroDetalle';
import Usuarios from './pages/Usuarios';
import UsuarioDetalle from './pages/UsuarioDetalle';
import NotFound from './pages/NotFound';

// Rutas de la aplicación (React Router). Sin login: se entra directo al inicio.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="libros" element={<Catalogo />} />
        <Route path="libros/:id" element={<LibroDetalle />} />
        <Route path="usuarios" element={<Usuarios />} />
        <Route path="usuarios/:id" element={<UsuarioDetalle />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
