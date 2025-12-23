import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { SAVE_COMPTE } from '../graphql/mutations';
import { GET_ALL_COMPTES } from '../graphql/queries';

const CreateCompte = () => {
    const [solde, setSolde] = useState('');
    const [type, setType] = useState('COURANT');

    const [saveCompte, { loading, error }] = useMutation(SAVE_COMPTE, {
        refetchQueries: [{ query: GET_ALL_COMPTES }],
    });

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            await saveCompte({
                variables: {
                    compte: {
                        solde: parseFloat(solde),
                        type
                    }
                }
            });
            setSolde('');
            setType('COURANT');
            alert('Compte créé avec succès !');
        } catch (err) {
            console.error('Erreur:', err);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mb-6 bg-white p-4 rounded shadow">
            <h2 className="text-lg font-semibold mb-3">Créer un Compte</h2>

            <div className="mb-3">
                <label className="block mb-1">Solde:</label>
                <input
                    type="number"
                    step="0.01"
                    value={solde}
                    onChange={e => setSolde(e.target.value)}
                    className="border px-3 py-2 rounded w-full"
                    required
                />
            </div>

            <div className="mb-3">
                <label className="block mb-1">Type:</label>
                <select
                    value={type}
                    onChange={e => setType(e.target.value)}
                    className="border px-3 py-2 rounded w-full"
                >
                    <option value="COURANT">Courant</option>
                    <option value="EPARGNE">Épargne</option>
                </select>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-gray-400"
            >
                {loading ? 'Création...' : 'Créer'}
            </button>

            {error && <p className="text-red-500 mt-2">Erreur: {error.message}</p>}
        </form>
    );
};

export default CreateCompte;