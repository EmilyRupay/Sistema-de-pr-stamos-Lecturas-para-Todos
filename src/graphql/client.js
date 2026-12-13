import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import { GRAPHQL_URL } from '../config/env';

// Fábrica del cliente Apollo (las pruebas crean uno nuevo con la caché vacía)
export const crearClienteApollo = () =>
  new ApolloClient({
    link: new HttpLink({ uri: GRAPHQL_URL }),
    cache: new InMemoryCache(),
  });

export const client = crearClienteApollo();
