import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, userRole, isLoading } = useAuthStore();
  const location = useLocation();

  // Mientras carga, mostrar spinner
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Si no está autenticado, redirigir a login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Si no tiene rol y NO está en la página de selección de perfil, redirigir ahí
  if (!userRole && location.pathname !== '/seleccionar-perfil') {
    return <Navigate to="/seleccionar-perfil" replace />;
  }

  // Si está en la página de selección de perfil, permitir acceso
  if (location.pathname === '/seleccionar-perfil') {
    return children;
  }

  // Si tiene roles permitidos y el usuario no está en la lista, redirigir según su rol
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    // Redirigir según el rol del usuario
    if (userRole === 'personal') {
      return <Navigate to="/copiloto" replace />;
    } else if (userRole === 'empresa') {
      return <Navigate to="/mapa" replace />;
    } else if (userRole === 'arquitectura') {
      return <Navigate to="/mapa" replace />;
    }
  }

  // Si pasa todas las validaciones, renderizar el componente
  return children;
};
