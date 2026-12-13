import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ApolloProvider } from '@apollo/client';
import { store } from './store';
import { client } from './graphql/client';
import App from './App';
import './index.css';

// Inicia el backend mock (MSW) antes de mostrar la app, para que las primeras llamadas
// REST y GraphQL ya queden interceptadas. También en producción: GitHub Pages no tiene backend.
async function iniciarMocks() {
  const { worker } = await import('./mocks/browser');
  return worker.start({
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
    onUnhandledRequest: 'bypass',
    quiet: import.meta.env.PROD,
  });
}

iniciarMocks().then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      {/* Redux (estado global) + Apollo (GraphQL) + Router (navegación) */}
      <Provider store={store}>
        <ApolloProvider client={client}>
          <HashRouter>
            <App />
          </HashRouter>
        </ApolloProvider>
      </Provider>
    </React.StrictMode>
  );
});
