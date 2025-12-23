import React from 'react';
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';
import CompteList from './components/CompteList';
import CreateCompte from './components/CreateCompte';

const client = new ApolloClient({
    uri: 'http://localhost:8082/graphql', // ← Changez 8080 en 8082
    cache: new InMemoryCache(),
});

function App() {
    return (
        <ApolloProvider client={client}>
            <div className="p-4">
                <h1 className="text-2xl font-bold mb-4">Gestion des Comptes</h1>
                <CreateCompte />
                <CompteList />
            </div>
        </ApolloProvider>
    );
}

export default App;