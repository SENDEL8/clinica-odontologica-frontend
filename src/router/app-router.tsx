import { createBrowserRouter, Navigate } from 'react-router-dom';
import LoginPage from '../modules/auth/pages/login-page';
import { useAuthStore } from '../core/auth/auth.store';

// Placeholder for Dashboard
const DashboardPlaceholder = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-[#0f1115]">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
        Dashboard
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Bienvenido, {user?.nombre || 'Usuario'}
      </p>
      <button
        onClick={() => logout()}
        className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-all"
      >
        Cerrar Sesión
      </button>
    </div>
  );
};

// Simple Protected Route wrapper
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

// Simple Public Route wrapper (prevents logged in users from visiting login)
const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

export const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    ),
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <DashboardPlaceholder />
      </ProtectedRoute>
    ),
  },
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />,
  },
]);
