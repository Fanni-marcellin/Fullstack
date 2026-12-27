import { Link, useLocation } from 'react-router-dom';
import { 
  MdDashboard, 
  MdPeople, 
  MdSchool, 
  MdGrade, 
  MdClass,
  MdMenu,
  MdLightMode,
  MdDarkMode
} from 'react-icons/md';
import { useTheme } from '../../context/ThemeContext';

const AdminSidebar = () => {
  const location = useLocation();
  const { sidebarCollapsed, toggleSidebar, isDark, toggleTheme } = useTheme();

  const menuItems = [
    { icon: MdDashboard, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: MdPeople, label: 'Gérer Utilisateurs', path: '/admin/users' },
    { icon: MdSchool, label: 'Étudiants', path: '/admin/students' },
    { icon: MdGrade, label: 'Notes', path: '/admin/notes' },
    { icon: MdClass, label: 'Classes', path: '/admin/classes' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className={`fixed left-0 top-0 h-full bg-white dark:bg-gray-800 shadow-lg transition-all duration-300 z-30 ${
      sidebarCollapsed ? 'w-16' : 'w-64'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        {!sidebarCollapsed && (
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">
            Admin Panel
          </h2>
        )}
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <MdMenu className="w-6 h-6 text-gray-600 dark:text-gray-300" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="mt-6">
        <ul className="space-y-2 px-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center px-3 py-3 rounded-lg transition-colors ${
                    isActive(item.path)
                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                  title={sidebarCollapsed ? item.label : ''}
                >
                  <Icon className="w-6 h-6" />
                  {!sidebarCollapsed && (
                    <span className="ml-3 font-medium">{item.label}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Theme toggle */}
      <div className="absolute bottom-4 left-0 right-0 px-4">
        <button
          onClick={toggleTheme}
          className="w-full flex items-center justify-center px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          title={sidebarCollapsed ? (isDark ? 'Mode clair' : 'Mode sombre') : ''}
        >
          {isDark ? (
            <MdLightMode className="w-6 h-6 text-yellow-500" />
          ) : (
            <MdDarkMode className="w-6 h-6 text-gray-600" />
          )}
          {!sidebarCollapsed && (
            <span className="ml-3 text-gray-700 dark:text-gray-300">
              {isDark ? 'Mode clair' : 'Mode sombre'}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;