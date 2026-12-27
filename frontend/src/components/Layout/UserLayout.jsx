import { Outlet } from 'react-router-dom';
import UserSidebar from '../Sidebar/UserSidebar';
import UserNavbar from '../Navbar/UserNavbar';
import { useTheme } from '../../context/ThemeContext';

const UserLayout = () => {
  const { sidebarCollapsed } = useTheme();

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <UserSidebar />
      
      {/* Main content */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${
        sidebarCollapsed ? 'ml-16' : 'ml-64'
      }`}>
        {/* Navbar */}
        <UserNavbar />
        
        {/* Page content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto">
          <div className="container mx-auto px-6 py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default UserLayout;