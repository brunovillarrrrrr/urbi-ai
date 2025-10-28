import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  RefreshCw,
  Send,
  Shield,
  Sparkles,
  TrendingUp,
  Menu,
  User,
} from "lucide-react";
import { useAuthStore } from "../store/authStore";

// Sistema de respuestas mejorado con variaciones
const RESPONSE_SYSTEM = {
  investment: {
    keywords: [
      "invertir",
      "inversion",
      "millones",
      "m",
      "presupuesto",
      "comprar",
    ],
    responses: [
      {
        text: "Basándome en tu presupuesto, las mejores opciones son:\n\n**🏆 Narvarte**\n• ROI: 14% anual\n• Precio: $32-35k/m²\n• Plusvalía: Creciente\n• Seguridad: Alta\n\n**🌟 Coyoacán**\n• ROI: 14.2% anual\n• Precio: $35-38k/m²\n• Plusvalía: Muy alta\n• Seguridad: Excelente\n\nAmbas zonas ofrecen excelente equilibrio entre rendimiento y seguridad. ¿Quieres que te muestre propiedades disponibles?",
        actions: ["Ver propiedades en Narvarte", "Ver propiedades en Coyoacán"],
      },
    ],
  },
  safety: {
    keywords: ["segur", "safe", "protec", "vigilancia", "criminalidad"],
    responses: [
      {
        text: "Las colonias más seguras según nuestro análisis son:\n\n**🛡️ Top 3 en Seguridad:**\n\n1. **Polanco** - 92/100\n   • Vigilancia privada 24/7\n   • Bajo índice delictivo\n   • Patrullaje constante\n\n2. **Santa Fe** - 89/100\n   • Zonas residenciales cerradas\n   • Seguridad corporativa\n   • Accesos controlados\n\n3. **Condesa** - 87/100\n   • Comunidad vigilante\n   • Iluminación óptima\n   • Presencia policial\n\n¿Te gustaría conocer el precio promedio en estas zonas?",
        actions: ["Ver precios", "Comparar con otras zonas"],
      },
    ],
  },
  growth: {
    keywords: [
      "plusval",
      "crecimiento",
      "growth",
      "valorización",
      "apreciación",
    ],
    responses: [
      {
        text: "**📈 Zonas con Mayor Plusvalía (Últimos 5 años):**\n\n1. **Roma Norte** - 92% 🚀\n   • Gentrificación acelerada\n   • Nuevos desarrollos\n   • Demanda alta constante\n\n2. **Condesa** - 88% ⭐\n   • Zona consolidada\n   • Cultura y gastronomía\n   • Perfil profesional\n\n3. **Del Valle Centro** - 85% 💎\n   • Conectividad mejorada\n   • Renovación urbana\n   • Precios competitivos\n\nEstas áreas mantienen tendencia positiva. ¿Quieres proyecciones a futuro?",
        actions: ["Ver proyecciones 2025-2030", "Comparar con mi presupuesto"],
      },
    ],
  },
  comparison: {
    keywords: ["compar", "versus", "vs", "diferencia", "mejor entre"],
    responses: [
      {
        text: "**⚖️ Comparativa Detallada:**\n\n**Polanco** 👔\n• Precio: $85-120k/m²\n• ROI: 8-10%\n• Perfil: Ejecutivo/Lujo\n• Plusvalía: Estable\n\n**Roma Norte** 🎨\n• Precio: $55-75k/m²\n• ROI: 12-15%\n• Perfil: Creativo/Joven\n• Plusvalía: Alta\n\n**Conclusión:** Roma Norte ofrece mejor ROI y crecimiento. Polanco es más exclusivo y estable.\n\n¿En cuál te gustaría invertir?",
        actions: ["Ver propiedades Polanco", "Ver propiedades Roma Norte"],
      },
    ],
  },
  roi: {
    keywords: ["roi", "retorno", "rendimiento", "ganancia", "rentabilidad"],
    responses: [
      {
        text: "**💰 Mejores ROI en CDMX:**\n\n**Top 5 por Rendimiento:**\n\n1. **Narvarte** - 14.5%\n2. **Portales** - 14.2%\n3. **Álamos** - 13.8%\n4. **Nápoles** - 13.5%\n5. **Del Valle** - 13.2%\n\nEstos rendimientos consideran:\n• Renta mensual promedio\n• Costos de mantenimiento\n• Impuestos y servicios\n• Tendencia de ocupación\n\n¿Quieres calcular tu ROI personalizado?",
        actions: ["Calcular mi ROI", "Ver detalles por zona"],
      },
    ],
  },
};

const DEFAULT_RESPONSE = {
  text: "Puedo ayudarte con información experta sobre:\n\n🎯 **Análisis de Inversión**\n• Recomendaciones por presupuesto\n• Cálculo de ROI personalizado\n• Proyecciones de plusvalía\n\n🏘️ **Comparativas de Zonas**\n• Seguridad y servicios\n• Precios y tendencias\n• Perfil demográfico\n\n📊 **Datos del Mercado**\n• Estadísticas actualizadas\n• Tendencias 2025\n• Oportunidades destacadas\n\n¿Sobre qué te gustaría saber más?",
  actions: ["Analizar zonas", "Calcular ROI", "Ver tendencias 2025"],
};

const GREETING =
  "¡Hola! 👋 Soy **URBI Copilot**, tu asistente inteligente de inversión inmobiliaria.\n\nEstoy aquí para ayudarte a tomar las mejores decisiones de inversión en CDMX con datos actualizados y análisis profesional.\n\n¿En qué puedo ayudarte hoy?";

const QUICK_ACTIONS = [
  {
    icon: TrendingUp,
    text: "¿Dónde invertir 2M?",
    query: "¿Dónde invertir 2 millones con buena plusvalía?",
  },
  {
    icon: Shield,
    text: "Zonas más seguras",
    query: "¿Cuáles son las zonas más seguras?",
  },
  { icon: MapPin, text: "Mejor ROI 2025", query: "¿Qué zona tiene mejor ROI?" },
];

export const CopilotPage = () => {
  const { user } = useAuthStore();
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: GREETING,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const findBestResponse = useCallback((userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    for (const [category, data] of Object.entries(RESPONSE_SYSTEM)) {
      const hasMatch = data.keywords.some((keyword) =>
        lowerMessage.includes(keyword)
      );
      if (hasMatch) {
        const response =
          data.responses[Math.floor(Math.random() * data.responses.length)];
        return response;
      }
    }

    return DEFAULT_RESPONSE;
  }, []);

  const handleSend = useCallback(
    (text = inputText) => {
      if (!text.trim()) return;

      const userMessage = {
        id: Date.now(),
        sender: "user",
        text: text.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setInputText("");
      setIsTyping(true);

      const typingDelay = Math.min(1000 + text.length * 20, 2500);

      setTimeout(() => {
        const response = findBestResponse(text);
        const botMessage = {
          id: Date.now() + 1,
          sender: "bot",
          text: response.text,
          actions: response.actions,
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, botMessage]);
        setIsTyping(false);
      }, typingDelay);
    },
    [inputText, findBestResponse]
  );

  const handleKeyPress = useCallback(
    (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  const handleActionClick = useCallback(
    (actionText) => {
      handleSend(actionText);
    },
    [handleSend]
  );

  const resetChat = useCallback(() => {
    setMessages([
      {
        id: 1,
        sender: "bot",
        text: GREETING,
        timestamp: new Date(),
      },
    ]);
    setInputText("");
  }, []);

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-background-card border-b border-primary/10 px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="md:hidden p-2 hover:bg-primary/10 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5 text-white" />
          </button>
          <motion.div
            className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg shadow-primary/20"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="w-5 h-5 text-white" strokeWidth={2.5} />
          </motion.div>
          <div>
            <h1 className="text-lg md:text-xl font-bold text-white">
              UrbiCopilot
            </h1>
            <p className="text-xs text-text-muted hidden md:block">
              Tu asistente inmobiliario personal
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={resetChat}
            className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
            title="Reiniciar conversación"
          >
            <RefreshCw className="w-4 h-4 text-white" />
          </button>
          {user && (
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-lg">
              <User className="w-4 h-4 text-primary" />
              <span className="text-sm text-white">{user.displayName}</span>
            </div>
          )}
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-background">
        <div className="max-w-4xl mx-auto">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
              className={`flex ${
                message.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] md:max-w-[75%] rounded-2xl shadow-sm ${
                  message.sender === "user"
                    ? "bg-gradient-to-br from-primary to-secondary px-4 py-3"
                    : "bg-background-card border border-primary/20 px-4 py-3"
                }`}
              >
                {message.sender === "bot" && (
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-accent" />
                    <span className="text-sm text-accent font-semibold">
                      URBI AI
                    </span>
                  </div>
                )}
                <div
                  className="text-sm md:text-base leading-relaxed whitespace-pre-line text-white"
                  dangerouslySetInnerHTML={{
                    __html: message.text.replace(
                      /\*\*(.*?)\*\*/g,
                      "<strong>$1</strong>"
                    ),
                  }}
                />
                {message.actions && (
                  <div className="mt-3 flex flex-col gap-2">
                    {message.actions.map((action, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleActionClick(action)}
                        className="text-sm bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80 text-white px-3 py-2 rounded-lg transition-all font-semibold shadow-sm text-left"
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                )}
                <p className="text-xs mt-2 text-text-muted">
                  {message.timestamp.toLocaleTimeString("es-MX", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="bg-background-card border border-primary/20 rounded-2xl px-4 py-3 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {[0, 0.15, 0.3].map((delay, i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -4, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay,
                        }}
                        className="w-2 h-2 bg-accent rounded-full"
                      />
                    ))}
                  </div>
                  <span className="text-sm text-text-muted">
                    Escribiendo...
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Quick Actions */}
      {messages.length === 1 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-4 md:px-6 py-3 bg-background border-t border-primary/20"
        >
          <div className="max-w-4xl mx-auto">
            <p className="text-sm text-white font-semibold mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              Acciones rápidas
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {QUICK_ACTIONS.map((action, index) => {
                const Icon = action.icon;
                return (
                  <motion.button
                    key={index}
                    onClick={() => handleSend(action.query)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-3 text-sm bg-gradient-to-r from-primary/20 to-secondary/20 hover:from-primary/30 hover:to-secondary/30 border border-primary/30 text-white px-4 py-3 rounded-xl transition-all"
                  >
                    <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-lg">
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-medium text-left">{action.text}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}

      {/* Input Area */}
      <div className="p-4 md:p-6 bg-background border-t border-primary/20">
        <div className="max-w-4xl mx-auto flex gap-3">
          <input
            ref={inputRef}
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Escribe tu pregunta..."
            className="flex-1 bg-background-card border border-primary/30 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3 text-sm md:text-base text-white placeholder:text-text-muted focus:outline-none transition-all"
          />
          <motion.button
            onClick={() => handleSend()}
            disabled={!inputText.trim() || isTyping}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Send className="w-5 h-5 md:w-6 md:h-6 text-white" strokeWidth={2.5} />
          </motion.button>
        </div>
      </div>
    </div>
  );
};
