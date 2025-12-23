import React from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_ALL_COMPTES } from '../graphql/queries';
import { DELETE_COMPTE } from '../graphql/mutations';

const CompteList = () => {
    const { loading, error, data } = useQuery(GET_ALL_COMPTES);
    const [deleteCompte] = useMutation(DELETE_COMPTE, {
        refetchQueries: [{ query: GET_ALL_COMPTES }]
    });

    const handleDelete = async (id) => {
        if (window.confirm('Voulez-vous vraiment supprimer ce compte ?')) {
            try {
                await deleteCompte({ variables: { id } });
            } catch (err) {
                alert('Erreur lors de la suppression');
            }
        }
    };

    if (loading) return <p>Chargement...</p>;
    if (error) return <p>Erreur : {error.message}</p>;

    return (
        <div>
            <h2 className="text-xl font-bold mb-4">Liste des Comptes</h2>
            {data.allComptes.map(compte => (
                <div key={compte.id} className="border p-4 my-2 rounded shadow">
                    <p><strong>ID:</strong> {compte.id}</p>
                    <p><strong>Solde:</strong> {compte.solde}€</p>
                    <p><strong>Date:</strong> {new Date(compte.dateCreation).toLocaleDateString()}</p>
                    <p><strong>Type:</strong> {compte.type}</p>
                    <button
                        onClick={() => handleDelete(compte.id)}
                        className="mt-2 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                        Supprimer
                    </button>
                </div>
            ))}
        </div>
    );
};

export default CompteList;