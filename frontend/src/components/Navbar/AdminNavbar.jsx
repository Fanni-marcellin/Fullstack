import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MdAccountCircle, MdSettings, MdLogout, MdKeyboardArrowDown } from 'react-icons/md';
import { useAuth } from '../../context/AuthContext';

const AdminNavbar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const profileMenuRef = useRef(null);

  // Test de la branche feature-payments
  // Get page title based on current route
  const getPageTitle = () => {
    const path = location.pathname;
    switch (path) {
      case '/admin':
      case '/admin/dashboard':
        return 'Bonjour Dashboard';
      case '/admin/users':
        return 'Gérer les Utilisateurs';
      case '/admin/students':
        return 'Bonjour Étudiants';
      case '/admin/notes':
        return 'Bonjour Notes';
      case '/admin/classes':
        return 'Bonjour Classes';
      default:
        return 'Administration';
    }
  };

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setShowProfileMenu(false);
  };

  return (
    <>
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Page Title */}
          <div>
            <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">
              {getPageTitle()}
            </h1>
          </div>

          {/* Profile Section */}
          <div className="relative" ref={profileMenuRef}>
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <MdAccountCircle className="w-8 h-8 text-gray-600 dark:text-gray-300" />
              <div className="text-left">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
                  {user?.email}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Administrateur
                </p>
              </div>
              <MdKeyboardArrowDown className="w-4 h-4 text-gray-600 dark:text-gray-300" />
            </button>

            {/* Profile Dropdown */}
            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-50">
                <button
                  onClick={() => {
                    setShowProfileModal(true);
                    setShowProfileMenu(false);
                  }}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <MdSettings className="w-4 h-4 mr-3" />
                  Gérer le compte
                </button>
                <button
                  onClick={handleLogout}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <MdLogout className="w-4 h-4 mr-3" />
                  Se déconnecter
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Profile Management Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md mx-4">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
              Bonjour "Gérer le compte"
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Cette page est en cours de développement. Vous pourrez bientôt gérer votre profil et changer votre mot de passe ici.
            </p>
            <button
              onClick={() => setShowProfileModal(false)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminNavbar;