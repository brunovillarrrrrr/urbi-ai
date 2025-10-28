import { motion } from "framer-motion";
import { TrendingUp, Shield, Activity, MapPin, X, Sparkles, ExternalLink, Home, Calculator, Eye } from "lucide-react";

function generarAnalisis(zone) {
  const { urbi_score, plusvalia_score, seguridad_score, choques_score, sismos_score, incendios_score } = zone;

  let analisis = ``;

  if (urbi_score >= 90) {
    analisis += `**Inversión de Élite.** Esta zona representa una oportunidad de inversión excepcional. `;
  } else if (urbi_score >= 85) {
    analisis += `**Potencial Premium.** Una opción de inversión muy sólida con excelentes fundamentales. `;
  } else if (urbi_score >= 80) {
    analisis += `**Sólido Crecimiento.** Ofrece un balance atractivo entre riesgo y retorno. `;
  } else {
    analisis += `**Oportunidad Emergente.** Con potencial de crecimiento a largo plazo, aunque con mayor riesgo. `;
  }

  if (plusvalia_score > 0.8) {
    analisis += `Su **plusvalía es notablemente alta**, lo que sugiere un rápido crecimiento del valor. `;
  } else if (plusvalia_score > 0.6) {
    analisis += `Presenta una **plusvalía saludable**, indicando un crecimiento constante y estable. `;
  }

  if (seguridad_score > 0.8) {
    analisis += `La **seguridad es excelente**, uno de los factores más destacados de la zona. `;
  } else if (seguridad_score < 0.5) {
    analisis += `Se debe prestar atención a los **índices de seguridad**, que son un área de oportunidad. `;
  }

  const riesgoAmbiental = (sismos_score + incendios_score) / 2;
  if (riesgoAmbiental > 0.7) {
    analisis += `El **riesgo ambiental es considerable**, un factor a tener en cuenta en cualquier desarrollo. `;
  }

  return analisis;
}

const UrbiScoreChart = ({ score }) => {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-32 h-32">
      <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 120 120">
        <circle
          className="text-gray-700"
          strokeWidth="10"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="60"
          cy="60"
        />
        <motion.circle
          className="text-primary"
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="60"
          cy="60"
          transform="rotate(-90 60 60)"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-white">{score}</span>
        <span className="text-xs text-text-muted">URBI Score</span>
      </div>
    </div>
  );
};

export function ZonePanel({ zone, nearbyProperties = [], onClose, onSimulate, onSelectProperty }) {
  console.log('🎨 ZonePanel renderizado:', {
    zone: zone?.colonia,
    urbiScore: zone?.urbi_score,
    propertiesCount: nearbyProperties.length
  });

  if (!zone) {
    console.log('❌ ZonePanel: No hay zona');
    return null;
  }

  const indicators = [
    {
      icon: TrendingUp,
      label: "Plusvalía",
      value: Math.round(zone.plusvalia_score * 10),
      color: "green",
    },
    {
      icon: Shield,
      label: "Seguridad",
      value: Math.round(zone.seguridad_score * 10),
      color: "blue",
    },
    {
      icon: Activity,
      label: "Movilidad",
      value: Math.round(zone.choques_score * 10),
      color: "yellow",
    },
    {
      icon: MapPin,
      label: "Riesgo Ambiental",
      value: Math.round(((zone.sismos_score + zone.incendios_score) / 2) * 10),
      color: "red",
    },
  ];

  const analisisDinamico = generarAnalisis(zone);

  const getActionableInsights = () => {
    const insights = [];
    if (zone.plusvalia_score > 0.7) {
      insights.push({
        icon: Calculator,
        text: "Simular Inversión a Largo Plazo",
        action: onSimulate,
      });
    }
    if (nearbyProperties.length > 0) {
      insights.push({
        icon: Eye,
        text: `Ver ${nearbyProperties.length} Propiedades Cercanas`,
        action: () => {
          const firstProperty = nearbyProperties[0];
          if (firstProperty) {
            onSelectProperty(firstProperty);
          }
        },
      });
    }
    return insights;
  };

  const actionableInsights = getActionableInsights();

  return (
    <div className="h-full w-full bg-background-card">
      <div className="h-full w-full flex flex-col">
        {/* ENCABEZADO (NO PEGAJOSO) */}
        <div className="border-b border-primary/10 px-5 py-4">
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-white mb-1">
              {zone.colonia}
            </h2>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-xs text-text-muted">Análisis URBI</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-primary/10 rounded-lg transition-colors text-text-muted hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* SCORE GENERAL - Destacado */}
        <div className="mt-4 flex justify-center">
          <UrbiScoreChart score={zone.urbi_score} />
        </div>
      </div>

      {/* CONTENIDO (CON SCROLL INDEPENDIENTE) */}
      <div className="flex-1 p-5 space-y-5 overflow-y-auto">
        {/* ANÁLISIS URBI - Mejorado */}
        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-accent" />
            <h3 className="text-sm font-semibold text-white">Análisis URBI</h3>
          </div>
          <p className="text-sm text-text-muted leading-relaxed" dangerouslySetInnerHTML={{ __html: analisisDinamico.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") }} />
        </div>

        {/* ACCIONES RECOMENDADAS */}
        {actionableInsights.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Acciones Recomendadas</h3>
            <div className="grid grid-cols-1 gap-3">
              {actionableInsights.map((insight, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  onClick={insight.action}
                  className="flex items-center gap-3 bg-primary/10 border border-primary/20 p-3 rounded-xl text-left w-full hover:bg-primary/20 transition-colors"
                >
                  <div className="p-2 rounded-lg bg-primary/20">
                    <insight.icon size={20} className="text-primary" />
                  </div>
                  <span className="text-sm font-semibold text-white">{insight.text}</span>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* INDICADORES */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Indicadores Clave</h3>
          <div className="grid grid-cols-2 gap-4">
            {indicators.map((ind, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className={`flex flex-col items-center justify-center text-center p-3 rounded-xl bg-${ind.color}-500/10 border border-${ind.color}-500/20`}
              >
                <ind.icon size={24} className={`text-${ind.color}-400 mb-2`} />
                <p className="text-xs text-text-muted">{ind.label}</p>
                <p className={`font-bold text-${ind.color}-400 text-lg`}>
                  {ind.value}/100
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* PROPIEDADES CERCANAS */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Home className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold text-white">
              Propiedades Cercanas ({nearbyProperties.length})
            </h3>
          </div>

          {nearbyProperties.length === 0 ? (
            <div className="bg-background/50 rounded-xl p-6 text-center">
              <Home className="w-12 h-12 text-text-muted mx-auto mb-3 opacity-50" />
              <p className="text-sm text-text-muted">
                No hay propiedades cercanas en esta zona
              </p>
              <p className="text-xs text-text-muted mt-2">
                Radio de búsqueda: 3 km
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {nearbyProperties.map((property, index) => (
                <motion.div
                  key={property.id || index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="bg-background rounded-xl overflow-hidden border border-primary/10 hover:border-primary/30 transition-all cursor-pointer group"
                  onClick={() => onSelectProperty && onSelectProperty(property)}
                >
                  <div className="relative h-24 overflow-hidden">
                    <img
                      src={property.imagenes?.[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop'}
                      alt={property.titulo || 'Propiedad'}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  <div className="p-3">
                    <h4 className="font-semibold text-white text-sm mb-1 line-clamp-2">
                      {property.titulo || 'Propiedad sin título'}
                    </h4>
                    <p className="text-xs text-text-muted mb-2 line-clamp-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3 flex-shrink-0" />
                      {property.ubicacion || 'Ubicación no disponible'}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-primary text-sm">
                        {property.precio || 'Precio no disponible'}
                      </p>
                      {property.url && property.url !== "#" && (
                        <a
                          href={property.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-xs text-accent hover:text-accent/80 transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>Ver</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <p className="text-xs text-text-muted mt-3 text-center">
            {nearbyProperties.length > 0
              ? 'Datos de Inmuebles24 - Actualizados en tiempo real'
              : 'Mueve el mapa para ver propiedades en otras zonas'
            }
          </p>
        </div>

        {/* BOTÓN */}
        <button
          onClick={onSimulate}
          className="w-full py-3 bg-gradient-to-r from-primary to-secondary rounded-xl text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all"
        >
          Simular Inversión
        </button>
      </div>
    </div>
    </div>
  );
}