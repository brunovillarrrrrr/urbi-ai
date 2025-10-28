import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { User, Building2, Compass } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { GradientText } from '../components/ui';

const profileTypes = [
  {
    id: 'personal',
    title: 'Uso Personal',
    description: 'Enfoque en inversiones inmobiliarias individuales, búsqueda de propiedades y análisis de mercado.',
    icon: User,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'empresa',
    title: 'Empresa / Inmobiliaria',
    description: 'Diseñado para empresas, centrado en inversiones a gran escala, análisis de mercado y gestión de carteras.',
    icon: Building2,
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'arquitectura',
    title: 'Arquitectura / Construcción',
    description: 'Para arquitectos y urbanistas, que ofrece herramientas para el análisis del sitio y el potencial de desarrollo.',
    icon: Compass,
    color: 'from-accent to-primary',
  },
];

export const SelectProfile = () => {
  const navigate = useNavigate();
  const { user, setUserRole } = useAuthStore();
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSelectProfile = async (profileId) => {
    setSelectedProfile(profileId);
    setIsLoading(true);

    try {
      const success = await setUserRole(user.uid, profileId);

      if (success) {
        // Redirigir según el perfil seleccionado
        setTimeout(() => {
          if (profileId === 'personal') {
            navigate('/copiloto');
          } else if (profileId === 'empresa') {
            navigate('/mapa');
          } else if (profileId === 'arquitectura') {
            navigate('/mapa');
          }
        }, 500);
      } else {
        setIsLoading(false);
        setSelectedProfile(null);
      }
    } catch (error) {
      console.error('Error al seleccionar perfil:', error);
      setIsLoading(false);
      setSelectedProfile(null);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12"
        >
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            <GradientText>Bienvenido a Urbi.ai</GradientText>
          </h1>
          <p className="text-text-muted text-base md:text-lg">
            Selecciona tu perfil para comenzar
          </p>
        </motion.div>

        {/* Profile Cards - Mobile: Vertical, Desktop: Horizontal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {profileTypes.map((profile, index) => {
            const Icon = profile.icon;
            const isSelected = selectedProfile === profile.id;

            return (
              <motion.div
                key={profile.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div
                  className={`
                    bg-background-card border rounded-2xl p-6 md:p-8 transition-all duration-300 h-full flex flex-col
                    ${isSelected
                      ? 'border-primary shadow-lg shadow-primary/20 scale-[1.02]'
                      : 'border-primary/20 hover:border-primary/40 hover:shadow-md hover:shadow-primary/10'
                    }
                  `}
                >
                  {/* Icon */}
                  <div className="flex justify-center mb-6">
                    <div
                      className={`
                        w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center
                        bg-gradient-to-br ${profile.color} shadow-lg
                      `}
                    >
                      <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" strokeWidth={2} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center mb-6 flex-1">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                      {profile.title}
                    </h3>
                    <p className="text-text-muted text-sm md:text-base leading-relaxed">
                      {profile.description}
                    </p>
                  </div>

                  {/* Button */}
                  <button
                    onClick={() => handleSelectProfile(profile.id)}
                    disabled={isLoading}
                    className={`
                      w-full py-3 md:py-3.5 rounded-xl font-semibold text-sm md:text-base
                      transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
                      ${isSelected
                        ? `bg-gradient-to-r ${profile.color} text-white shadow-lg`
                        : 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/30'
                      }
                    `}
                  >
                    {isLoading && isSelected ? (
                      <span className="flex items-center justify-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        />
                        Configurando...
                      </span>
                    ) : (
                      'Seleccionar'
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
