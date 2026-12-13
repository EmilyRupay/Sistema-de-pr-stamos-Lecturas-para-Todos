import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ApolloProvider } from '@apollo/client';
import { crearStore } from './store';
import { crearClienteApollo } from './graphql/client';
import App from './App';

// Renderiza la app completa en una ruta, con un store de Redux y una caché de Apollo nuevos,
// para que cada prueba sea independiente.
export function renderApp(ruta = '/') {
  const store = crearStore();
  const utils = render(
    <Provider store={store}>
      <ApolloProvider client={crearClienteApollo()}>
        <MemoryRouter initialEntries={[ruta]}>
          <App />
        </MemoryRouter>
      </ApolloProvider>
    </Provider>
  );
  return { ...utils, store };
}

// Renderiza un componente suelto dentro de un Router (para los <Link>)
export function renderConRouter(ui) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}
