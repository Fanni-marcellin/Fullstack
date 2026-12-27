import React from 'react';
import { Link } from 'react-router-dom';
import { MdBlock } from 'react-icons/md';

const Unauthorized = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full text-center">
        <MdBlock className="mx-auto h-16 w-16 text-red-500" />
        <h2 className="mt-6 text-3xl font-extrabold text-gray-900 dark:text-white">
          Accès non autorisé
        </h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Vous n'avez pas les permissions nécessaires pour accéder à cette page.
        </p>
        <div className="mt-6">
          <Link
            to="/login"
            className="text-blue-600 hover:text-blue-500 font-medium"
          >
            Retour à la connexion
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
