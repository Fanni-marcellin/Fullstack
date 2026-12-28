import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';

// Auth components
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import ForgotPassword from './pages/Auth/ForgotPassword';
import ResetPassword from './pages/Auth/ResetPassword';

// Admin components
import AdminLayout from './components/Layout/AdminLayout';
import AdminDashboard from './pages/Admin/Dashboard';
import UserManagement from './pages/Admin/UserManagement';
import Students from './pages/Admin/Students';
import Notes from './pages/Admin/Notes';
import Classes from './pages/Admin/Classes';

// User components
import UserLayout from './components/Layout/UserLayout';
import UserDashboard from './pages/User/Dashboard';
import UserNotes from './pages/User/Notes';

// Other pages
import Unauthorized from './pages/Unauthorized';
import NotFound from './pages/NotFound';

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Public routes */}
      <Route 
        path="/login" 
        element={user ? <Navigate to={user.userType === 'ADMIN' ? '/admin' : '/user'} /> : <Login />} 
      />
      <Route 
        path="/register" 
        element={user ? <Navigate to={user.userType === 'ADMIN' ? '/admin' : '/user'} /> : <Register />} 
      />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      
      {/* Admin routes */}
      <Route path="/admin" element={
        <ProtectedRoute requireAdmin>
          <AdminLayout />
        </ProtectedRoute>
      }>
        <Route index element={<AdminDashboard />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="students" element={<Students />} />
        <Route path="notes" element={<Notes />} />
        <Route path="classes" element={<Classes />} />
      </Route>

      {/* User routes */}
      <Route path="/user" element={
        <ProtectedRoute requireUser>
          <UserLayout />
        </ProtectedRoute>
      }>
        <Route index element={<UserDashboard />} />
        <Route path="dashboard" element={<UserDashboard />} />
        <Route path="notes" element={<UserNotes />} />
      </Route>

      {/* Default redirects */}
      <Route 
        path="/" 
        element={
          user ? (
            <Navigate to={user.userType === 'ADMIN' ? '/admin' : '/user'} />
          ) : (
            <Navigate to="/login" />
          )
        } 
      />
      
      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
            <AppRoutes />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;