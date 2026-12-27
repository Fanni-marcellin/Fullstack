import React from 'react';
import { Link } from 'react-router-dom';
import { MdError } from 'react-icons/md';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full text-center">
        <MdError className="mx-auto h-16 w-16 text-gray-500" />
        <h2 className="mt-6 text-3xl font-extrabold text-gray-900 dark:text-white">
          404 - Page non trouvée
        </h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          La page que vous recherchez n'existe pas.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="text-blue-600 hover:text-blue-500 font-medium"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;