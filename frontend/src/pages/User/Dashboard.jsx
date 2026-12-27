import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { userAPI } from '../../config/api';
import { MdSchool, MdGrade, MdCalendarToday } from 'react-icons/md';

const UserDashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await userAPI.getDashboard();
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center">
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <MdSchool className="w-8 h-8" />
          </div>
          <div className="ml-4">
            <h1 className="text-2xl font-bold">
              Bienvenue, {user?.firstName} {user?.lastName}!
            </h1>
            <p className="text-blue-100 mt-1">
              {user?.role} • {user?.email}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Academic Info */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
              <MdSchool className="w-6 h-6 text-green-600 dark:text-green-300" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Niveau d'études
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {user?.role}
              </p>
            </div>
          </div>
        </div>

        {/* Recent Grades */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
              <MdGrade className="w-6 h-6 text-blue-600 dark:text-blue-300" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Dernière note
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                85/100
              </p>
            </div>
          </div>
        </div>

        {/* Account Status */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-full">
              <MdCalendarToday className="w-6 h-6 text-purple-600 dark:text-purple-300" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Membre depuis
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {new Date(user?.createdAt || Date.now()).toLocaleDateString('fr-FR', { 
                  year: 'numeric', 
                  month: 'long' 
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Activité récente
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    Note ajoutée en Mathématiques
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Il y a 2 jours
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    Profil mis à jour
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Il y a 1 semaine
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    Compte créé et approuvé
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(user?.createdAt || Date.now()).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Actions rapides
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <button className="w-full text-left p-4 bg-blue-50 dark:bg-blue-900 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-800 transition-colors">
              <div className="flex items-center">
                <MdGrade className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                <div className="ml-3">
                  <p className="font-medium text-gray-900 dark:text-white">
                    Consulter mes notes
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Voir toutes vos évaluations
                  </p>
                </div>
              </div>
            </button>
            
            <button className="w-full text-left p-4 bg-green-50 dark:bg-green-900 rounded-lg hover:bg-green-100 dark:hover:bg-green-800 transition-colors">
              <div className="flex items-center">
                <MdSchool className="w-5 h-5 text-green-600 dark:text-green-300" />
                <div className="ml-3">
                  <p className="font-medium text-gray-900 dark:text-white">
                    Mon parcours
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Suivre votre progression
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Information Panel */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Informations importantes
        </h2>
        <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
          <p className="text-blue-800 dark:text-blue-200">
            <strong>Note :</strong> Cette plateforme est en cours de développement. 
            De nouvelles fonctionnalités seront ajoutées prochainement pour enrichir votre expérience d'apprentissage.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;