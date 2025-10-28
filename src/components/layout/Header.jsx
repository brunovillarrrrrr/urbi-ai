import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../../store/authStore';
import { Button, GradientText } from '../ui';
import { LogOut, User, BarChart3, Map, MessageSquare } from 'lucide-react';

export const Header = () => {
  const { user, userRole, signOut } = useAuthStore();
  const location = useLocation();


  return (
    <header className="sticky top-0 z-40 bg-background-card/80 backdrop-blur-lg border-b border-primary/10">
      <div className="max-w-full px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-lg sm:text-xl lg:text-2xl font-bold"
            >
              <GradientText>URBI.AI</GradientText>
            </motion.div>
          </Link>

          {/* Navigation - Mostrar según el rol */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-6">
            {/* Copiloto - Solo para perfil Personal */}
            {userRole === 'personal' && (
              <Link
                to="/copiloto"
                className={`flex items-center gap-2 transition-colors text-sm lg:text-base ${
                  location.pathname === '/copiloto'
                    ? 'text-white'
                    : 'text-text-muted hover:text-white'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Copiloto</span>
              </Link>
            )}

            {/* Mapa - Para perfiles Empresa y Arquitectura */}
            {(userRole === 'empresa' || userRole === 'arquitectura') && (
              <Link
                to="/mapa"
                className={`flex items-center gap-2 transition-colors text-sm lg:text-base ${
                  location.pathname === '/mapa'
                    ? 'text-white'
                    : 'text-text-muted hover:text-white'
                }`}
              >
                <Map className="w-4 h-4" />
                <span>Mapa</span>
              </Link>
            )}

            {/* Insights - Solo para perfil Arquitectura */}
            {userRole === 'arquitectura' && (
              <Link
                to="/insights"
                className={`flex items-center gap-2 transition-colors text-sm lg:text-base ${
                  location.pathname === '/insights'
                    ? 'text-white'
                    : 'text-text-muted hover:text-white'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>Insights</span>
              </Link>
            )}
          </nav>

          {/* Auth Section */}
          <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
            {user ? (
              <>
                <Link
                  to="/proyectos"
                  className="hidden sm:flex items-center gap-2 text-text-muted hover:text-white transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="text-xs sm:text-sm max-w-[100px] sm:max-w-none truncate">
                    {user.displayName}
                  </span>
                </Link>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={signOut}
                  className="flex items-center gap-1.5 sm:gap-2"
                >
                  <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline text-xs sm:text-sm">Salir</span>
                </Button>
              </>
            ) : (
              <Link to="/login">
                <Button
                  variant="primary"
                  size="sm"
                  className="text-xs sm:text-sm px-3 sm:px-4"
                >
                  Iniciar Sesión
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
