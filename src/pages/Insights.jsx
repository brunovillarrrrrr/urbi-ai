import { motion } from 'framer-motion';
import { TrendingUp, MapPin, Shield, Activity } from 'lucide-react';
import { AnimatedCard, GradientText } from '../components/ui';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';

const PLUSVALIA_DATA = [
  { mes: 'Ene', precio: 42000 },
  { mes: 'Feb', precio: 43200 },
  { mes: 'Mar', precio: 44100 },
  { mes: 'Abr', precio: 45500 },
  { mes: 'May', precio: 47000 },
  { mes: 'Jun', precio: 48500 },
];

const TOP_ZONAS = [
  { nombre: 'Roma Norte', roi: 18, score: 88 },
  { nombre: 'Condesa', roi: 16, score: 87 },
  { nombre: 'Del Valle', roi: 15, score: 86 },
  { nombre: 'Polanco', roi: 14, score: 92 },
  { nombre: 'Coyoacán', roi: 13, score: 83 },
];

const RADAR_DATA = [
  { indicator: 'Plusvalía', value: 85 },
  { indicator: 'Seguridad', value: 82 },
  { indicator: 'Servicios', value: 90 },
  { indicator: 'Conectividad', value: 88 },
  { indicator: 'Calidad Aire', value: 75 },
];

export const Insights = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-background-card border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
              <GradientText>Panel de Insights</GradientText>
            </h1>
            <p className="text-text-muted text-sm sm:text-base">
              Análisis y estadísticas del mercado inmobiliario en CDMX
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <AnimatedCard delay={0.1} className="p-4 sm:p-5 lg:p-6">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-text-muted text-xs sm:text-sm">Plusvalía Promedio</p>
                <p className="text-xl sm:text-2xl font-bold text-white">+12.5%</p>
              </div>
            </div>
            <p className="text-xs text-text-muted">vs año anterior</p>
          </AnimatedCard>

          <AnimatedCard delay={0.2} className="p-4 sm:p-5 lg:p-6">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-secondary" />
              </div>
              <div className="min-w-0">
                <p className="text-text-muted text-xs sm:text-sm">Índice Seguridad</p>
                <p className="text-xl sm:text-2xl font-bold text-white">84/100</p>
              </div>
            </div>
            <p className="text-xs text-text-muted">Promedio CDMX</p>
          </AnimatedCard>

          <AnimatedCard delay={0.3} className="p-4 sm:p-5 lg:p-6">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <div className="min-w-0">
                <p className="text-text-muted text-xs sm:text-sm">Zonas Analizadas</p>
                <p className="text-xl sm:text-2xl font-bold text-white">150+</p>
              </div>
            </div>
            <p className="text-xs text-text-muted">Colonias de CDMX</p>
          </AnimatedCard>

          <AnimatedCard delay={0.4} className="p-4 sm:p-5 lg:p-6">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-text-muted text-xs sm:text-sm">ROI Promedio</p>
                <p className="text-xl sm:text-2xl font-bold text-white">14.2%</p>
              </div>
            </div>
            <p className="text-xs text-text-muted">Anual estimado</p>
          </AnimatedCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Plusvalía Histórica */}
          <AnimatedCard delay={0.5} className="p-4 sm:p-5 lg:p-6">
            <h3 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Plusvalía Histórica (6 meses)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={PLUSVALIA_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="mes" stroke="#a0a0a0" />
                <YAxis stroke="#a0a0a0" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #5C8DFF33',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="precio"
                  stroke="#5C8DFF"
                  strokeWidth={3}
                  dot={{ fill: '#5C8DFF', r: 6 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </AnimatedCard>

          {/* Top 5 Zonas por ROI */}
          <AnimatedCard delay={0.6} className="p-4 sm:p-5 lg:p-6">
            <h3 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Top 5 Zonas por ROI</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={TOP_ZONAS} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis type="number" stroke="#a0a0a0" />
                <YAxis type="category" dataKey="nombre" stroke="#a0a0a0" width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #5C8DFF33',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="roi" fill="#5C8DFF" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </AnimatedCard>
        </div>

        {/* Radar Chart */}
        <AnimatedCard delay={0.7} className="p-4 sm:p-5 lg:p-6 mb-6 sm:mb-8">
          <h3 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Análisis Multidimensional - CDMX Centro</h3>
          <ResponsiveContainer width="100%" height={300} className="sm:!h-[350px] lg:!h-[400px]">
            <RadarChart data={RADAR_DATA}>
              <PolarGrid stroke="#333" />
              <PolarAngleAxis dataKey="indicator" stroke="#a0a0a0" />
              <PolarRadiusAxis stroke="#a0a0a0" />
              <Radar
                name="Score"
                dataKey="value"
                stroke="#5C8DFF"
                fill="#5C8DFF"
                fillOpacity={0.6}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #5C8DFF33',
                  borderRadius: '8px',
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </AnimatedCard>

        {/* Zonas Emergentes */}
        <AnimatedCard delay={0.8} className="p-6">
          <h3 className="text-white font-semibold mb-4">Zonas Emergentes</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['Narvarte', 'Doctores', 'Santa María la Ribera'].map((zona, index) => (
              <div key={index} className="bg-background rounded-lg p-4 border border-primary/10">
                <h4 className="text-white font-semibold mb-2">{zona}</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-muted">Crecimiento:</span>
                    <span className="text-primary font-semibold">+{8 + index * 2}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">Precio/m²:</span>
                    <span className="text-white">${(28 + index * 3) * 1000}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">Potencial:</span>
                    <span className="text-accent font-semibold">Alto</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </AnimatedCard>
      </div>
    </div>
  );
};
