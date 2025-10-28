import { AnimatePresence, motion } from "framer-motion";
import {
  MapPin,
  MessageCircle,
  RefreshCw,
  Send,
  Shield,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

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

const UrbiScen = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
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
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Solo mostrar en las rutas de mapa e insights (para empresa y arquitectura)
  const shouldShow = location.pathname === "/mapa" || location.pathname === "/insights";

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const findBestResponse = useCallback((userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    // Buscar coincidencias en el sistema de respuestas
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

    // Respuesta por defecto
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

      // Simular delay realista de typing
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

  // No renderizar nada si no estamos en la ruta correcta
  if (!shouldShow) return null;

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-full shadow-2xl shadow-purple-500/30 flex items-center justify-center hover:scale-110 active:scale-95 transition-transform z-[9999] group"
            whileHover={{ rotate: 5 }}
            aria-label="Abrir URBI Copilot"
          >
            <MessageCircle className="w-7 h-7 text-white" strokeWidth={2.5} />
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [1, 0.8, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400 to-pink-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Mobile Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9998] md:hidden"
            />

            {/* Chat Container */}
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed inset-x-0 bottom-0 md:bottom-6 md:right-6 md:left-auto w-full md:w-full md:max-w-[min(33dvw,350px)] h-[81dvh] md:h-[min(81dvh,750px)] bg-background-card md:rounded-3xl rounded-t-3xl shadow-xl border-t md:border border-primary/20 flex flex-col z-[9999] overflow-hidden"
            >
              {/* Header */}
              <div className="relative bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 p-3 border-b border-primary/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <motion.div
                      className="w-9 h-9 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-sm shadow-primary/20"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <Sparkles
                        className="w-5 h-5 text-white"
                        strokeWidth={2.5}
                      />
                    </motion.div>
                    <div>
                      <h3 className="text-white font-bold text-sm">
                        URBI Copilot
                      </h3>
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                        <p className="text-text-muted text-xs font-medium">
                          En línea
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={resetChat}
                      className="p-1.5 hover:bg-primary/20 rounded-lg transition-colors"
                      title="Reiniciar conversación"
                    >
                      <RefreshCw className="w-4 h-4 text-white" />
                    </button>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="p-1.5 hover:bg-primary/20 rounded-lg transition-colors"
                      title="Cerrar"
                    >
                      <X className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-2 space-y-2 bg-background">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[90%] rounded-xl shadow-sm ${
                        message.sender === "user"
                          ? "bg-gradient-to-br from-primary to-secondary px-3 py-2"
                          : "bg-background-card border border-primary/20 px-3 py-2"
                      }`}
                    >
                      {message.sender === "bot" && (
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <Sparkles className="w-3 h-3 text-accent" />
                          <span className="text-xs text-accent font-semibold">
                            URBI AI
                          </span>
                        </div>
                      )}
                      <div
                        className={`text-xs leading-relaxed whitespace-pre-line text-white`}
                        dangerouslySetInnerHTML={{
                          __html: message.text.replace(
                            /\*\*(.*?)\*\*/g,
                            "<strong>$1</strong>"
                          ),
                        }}
                      />
                      {message.actions && (
                        <div className="mt-2 flex flex-col gap-1.5">
                          {message.actions.map((action, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleActionClick(action)}
                              className="text-xs bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80 text-white px-2.5 py-1.5 rounded-lg transition-all font-semibold shadow-sm text-left"
                            >
                              {action}
                            </button>
                          ))}
                        </div>
                      )}
                      <p
                        className="text-[10px] mt-1.5 text-text-muted"
                      >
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
                    <div className="bg-background-card border border-primary/20 rounded-xl px-3 py-2 shadow-sm">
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
                              className="w-1.5 h-1.5 bg-accent rounded-full"
                            />
                          ))}
                        </div>
                        <span className="text-xs text-text-muted">
                          Escribiendo...
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Actions */}
              {messages.length === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="px-2 py-2 bg-background border-t border-primary/20"
                >
                  <p className="text-xs text-white font-semibold mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-accent" />
                    Acciones rápidas
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {QUICK_ACTIONS.map((action, index) => {
                      const Icon = action.icon;
                      return (
                        <motion.button
                          key={index}
                          onClick={() => handleSend(action.query)}
                          whileHover={{ scale: 1.01, x: 2 }}
                          whileTap={{ scale: 0.98 }}
                          className="flex items-center gap-2 text-xs bg-gradient-to-r from-primary/20 to-secondary/20 hover:from-primary/30 hover:to-secondary/30 border border-primary/30 text-white px-2.5 py-2 rounded-lg transition-all group"
                        >
                          <div className="p-1.5 bg-gradient-to-br from-primary to-secondary rounded-md flex-shrink-0">
                            <Icon className="w-3 h-3 text-white" />
                          </div>
                          <span className="font-medium text-left flex-1 leading-tight">{action.text}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Input Area */}
              <div className="p-2 bg-background border-t border-primary/20">
                <div className="flex gap-1.5">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Pregunta..."
                    className="flex-1 bg-background-card border border-primary/30 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-3 py-2 text-xs text-white placeholder:text-text-muted focus:outline-none transition-all"
                  />
                  <motion.button
                    onClick={() => handleSend()}
                    disabled={!inputText.trim() || isTyping}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center shadow-sm shadow-primary/30 hover:shadow-md hover:shadow-primary/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex-shrink-0"
                  >
                    <Send className="w-4 h-4 text-white" strokeWidth={2.5} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default UrbiScen;
