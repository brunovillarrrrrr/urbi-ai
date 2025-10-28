import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button, AnimatedCard, GradientText } from '../components/ui';
import { CloudSceneThree } from '../components/3d/UrbiScene';
import { useAuthStore } from '../store/authStore';
import { MapPin, TrendingUp, Shield, Building2 } from 'lucide-react';

export const Home = () => {
  const { user, signInWithGoogle } = useAuthStore();


  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-background min-h-[500px] sm:min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 sm:opacity-30 pointer-events-none">
          <CloudSceneThree />
        </div>

        {/* Animated gradient orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.5, 0.3, 0.5],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 pointer-events-none">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
                <GradientText animate>URBI.AI</GradientText>
              </h1>
              <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4">
                Predice dónde invertir, construir o vivir.
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg lg:text-xl text-text-muted mb-6 sm:mb-8 max-w-2xl"
            >
              Conecta tus decisiones con datos reales. Análisis inteligente de plusvalía,
              seguridad, servicios y más para encontrar la mejor zona en CDMX.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pointer-events-auto"
            >
              {user ? (
                <Link to="/dashboard">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Entrar al Mapa
                  </Button>
                </Link>
              ) : (
                <Link to="/login">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Iniciar Sesión
                  </Button>
                </Link>
              )}
              <Link to="/dashboard">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Explorar Demo
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12 lg:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4">
              Análisis <GradientText>Inteligente</GradientText> de Zonas
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-text-muted max-w-2xl mx-auto px-4">
              Utilizamos datos reales y machine learning para calcular el URBI Score
              de cada colonia
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {/* Feature 1 */}
            <AnimatedCard delay={0.1} className="text-center p-6 sm:p-8">
              <motion.div
                className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <TrendingUp className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
              </motion.div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">Plusvalía</h3>
              <p className="text-sm sm:text-base text-text-muted">
                Proyecciones de crecimiento inmobiliario basadas en datos históricos
              </p>
            </AnimatedCard>

            {/* Feature 2 */}
            <AnimatedCard delay={0.2} className="text-center p-6 sm:p-8">
              <motion.div
                className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-secondary/20 to-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6"
                whileHover={{ scale: 1.1, rotate: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Shield className="w-7 h-7 sm:w-8 sm:h-8 text-secondary" />
              </motion.div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">Seguridad</h3>
              <p className="text-sm sm:text-base text-text-muted">
                Índices de seguridad actualizados desde datos abiertos CDMX
              </p>
            </AnimatedCard>

            {/* Feature 3 */}
            <AnimatedCard delay={0.3} className="text-center p-6 sm:p-8">
              <motion.div
                className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-accent/20 to-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <MapPin className="w-7 h-7 sm:w-8 sm:h-8 text-accent" />
              </motion.div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">Servicios</h3>
              <p className="text-sm sm:text-base text-text-muted">
                Proximidad a transporte, comercios, hospitales y más
              </p>
            </AnimatedCard>

            {/* Feature 4 */}
            <AnimatedCard delay={0.4} className="text-center p-6 sm:p-8">
              <motion.div
                className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6"
                whileHover={{ scale: 1.1, rotate: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Building2 className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
              </motion.div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">ROI Predictor</h3>
              <p className="text-sm sm:text-base text-text-muted">
                Simula inversiones y obtén proyecciones de retorno personalizadas
              </p>
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12 lg:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
              ¿Cómo <GradientText>funciona</GradientText>?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Explora el Mapa</h3>
              <p className="text-text-muted">
                Navega por las colonias de CDMX y visualiza sus URBI Scores
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Analiza Datos</h3>
              <p className="text-text-muted">
                Revisa indicadores clave: plusvalía, seguridad, servicios
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center"
            >
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Simula tu Inversión</h3>
              <p className="text-text-muted">
                Calcula ROI, riesgos y obtén recomendaciones personalizadas
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-12 sm:py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent bg-[length:200%_auto] animate-gradient" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
              Invierte con inteligencia.<br className="hidden sm:block" />
              <span className="sm:hidden"> </span>Vive con datos.
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-white/90 mb-6 sm:mb-8 px-4">
              Únete a inversionistas y desarrolladores que ya están tomando
              decisiones basadas en datos
            </p>
            <Link to="/dashboard">
              <Button
                variant="primary"
                size="lg"
                className="bg-white text-primary hover:bg-white/90 hover:scale-105"
              >
                Comenzar Ahora
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
