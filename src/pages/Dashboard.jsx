import { AnimatePresence, motion } from "framer-motion";
import { Building2, Loader2, MapPin, Search, X } from "lucide-react";
import { useCallback, useMemo, useState, useEffect } from "react";
import { MapComponent, getDistanceKm } from "../components/map/MapComponent";
import { SimulatorModal } from "../components/map/SimulatorModal";
import { ZonePanel } from "../components/map/ZonePanel";
import { useAuthStore } from "../store/authStore";

export const Dashboard = () => {
  const { userRole } = useAuthStore();

  // Estados
  const [selectedZone, setSelectedZone] = useState(null);
  const [showSimulator, setShowSimulator] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showPropertiesPanel, setShowPropertiesPanel] = useState(true);
  const [inmuebles, setInmuebles] = useState([]);
  const [zonas, setZonas] = useState([]);
  const [isLoadingProperties, setIsLoadingProperties] = useState(true);
  const [mapCenter, setMapCenter] = useState({ lat: 19.4326, lng: -99.1332 });

  // Constantes
  const RADIUS_KM = 3;
  const FEATURED_RADIUS_KM = 5;

  // Callback cuando se cargan los inmuebles del MapComponent
  const handleInmueblesLoaded = useCallback((data) => {
    console.log("📦 Inmuebles cargados:", data.length);
    setInmuebles(data);
    setIsLoadingProperties(false);
  }, []);

  useEffect(() => {
    fetch('/datos_inmuebles.json')
      .then(res => res.json())
      .then(data => {
        handleInmueblesLoaded(data);
      })
      .catch(err => {
        console.error('Error fetching inmuebles:', err);
        setIsLoadingProperties(false);
      });
    fetch('/datos_zona.json')
      .then(res => res.json())
      .then(data => {
        setZonas(data);
      })
      .catch(err => {
        console.error('Error fetching zonas:', err);
      });
  }, [handleInmueblesLoaded]);

  // Callback cuando el mapa se mueve
  const handleMapMove = useCallback((center) => {
    setMapCenter(center);
    console.log("🗺️ Mapa movido a:", center);
  }, []);

  // Filtrar inmuebles por búsqueda
  const filteredInmuebles = useMemo(() => {
    if (!searchQuery.trim()) return inmuebles;

    const query = searchQuery.toLowerCase();
    return inmuebles.filter(
      (p) =>
        p.titulo?.toLowerCase().includes(query) ||
        p.ubicacion?.toLowerCase().includes(query) ||
        p.colonia?.toLowerCase().includes(query)
    );
  }, [inmuebles, searchQuery]);

  // Obtener propiedades destacadas cercanas al centro del mapa
  const featuredProperties = useMemo(() => {
    if (!filteredInmuebles.length) return [];

    console.log("🔍 Calculando propiedades destacadas cerca de:", mapCenter);

    const nearbyProps = filteredInmuebles
      .filter((p) => {
        if (!p.imagenes || !p.imagenes.length || !p.latitud || !p.longitud)
          return false;
        const dist = getDistanceKm(
          mapCenter.lat,
          mapCenter.lng,
          p.latitud,
          p.longitud
        );
        return dist <= FEATURED_RADIUS_KM;
      })
      .sort((a, b) => {
        const distA = getDistanceKm(
          mapCenter.lat,
          mapCenter.lng,
          a.latitud,
          a.longitud
        );
        const distB = getDistanceKm(
          mapCenter.lat,
          mapCenter.lng,
          b.latitud,
          b.longitud
        );
        return distA - distB;
      })
      .slice(0, 3)
      .map((p) => ({
        id: p.id,
        name: p.titulo || "Propiedad Destacada",
        image: p.imagenes[0],
        location: p.ubicacion || "Ciudad de México",
        price: p.precio || "Precio no disponible",
        url: p.url || "#",
        distance: getDistanceKm(
          mapCenter.lat,
          mapCenter.lng,
          p.latitud,
          p.longitud
        ),
      }));

    console.log("✅ Propiedades destacadas encontradas:", nearbyProps.length);
    return nearbyProps;
  }, [filteredInmuebles, mapCenter]);

  // Callback para centrar el mapa cuando se selecciona un inmueble
  const handleSelectInmueble = useCallback((inmueble) => {
    if (!inmueble.latitud || !inmueble.longitud) {
      console.warn("⚠️ Inmueble sin coordenadas:", inmueble);
      return;
    }

    const map = window._leaflet_map;
    if (map) {
      map.setView([inmueble.latitud, inmueble.longitud], 16, {
        animate: true,
        duration: 0.5,
      });
      console.log("✅ Mapa centrado en:", inmueble.titulo);
    }

    const inmuebleColonia = inmueble.titulo.split(",")[0].toUpperCase();
    const zona = zonas.find(z => z.colonia.toUpperCase() === inmuebleColonia);
    if(zona) {
      setSelectedZone(zona);
    }

  }, [zonas]);

  // Calcular propiedades cercanas a la zona seleccionada
  const nearbyProperties = useMemo(() => {
    if (!selectedZone || !inmuebles.length) {
      console.log("⚠️ No hay zona seleccionada o inmuebles:", {
        hasZone: !!selectedZone,
        inmueblesCount: inmuebles.length,
      });
      return [];
    }

    console.log("🔍 Buscando propiedades cerca de:", selectedZone.colonia);

    const cerca = inmuebles
      .filter((p) => {
        if (!p.latitud || !p.longitud) return false;
        const dist = getDistanceKm(
          selectedZone.latitud,
          selectedZone.longitud,
          p.latitud,
          p.longitud
        );
        return dist <= RADIUS_KM;
      })
      .sort((a, b) => {
        const distA = getDistanceKm(
          selectedZone.latitud,
          selectedZone.longitud,
          a.latitud,
          a.longitud
        );
        const distB = getDistanceKm(
          selectedZone.latitud,
          selectedZone.longitud,
          b.latitud,
          b.longitud
        );
        return distA - distB;
      })
      .slice(0, 10);

    console.log("✅ Propiedades encontradas:", cerca.length);
    return cerca;
  }, [selectedZone, inmuebles]);

  // Limpiar búsqueda
  const handleClearSearch = useCallback(() => {
    setSearchQuery("");
  }, []);

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      {/* Search Bar - Mobile & Desktop */}
      <div className="bg-background-card border-b border-primary/10 px-4 py-3 flex items-center gap-3 z-10">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar propiedades o zonas..."
            className="w-full bg-background border border-primary/20 rounded-lg pl-10 pr-10 py-2 text-sm text-white placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          />
          {searchQuery && (
            <button
              onClick={handleClearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <button
          onClick={() => setShowPropertiesPanel(!showPropertiesPanel)}
          className="md:hidden p-2 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
          aria-label="Toggle properties panel"
        >
          <Building2 className="w-5 h-5 text-primary" />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Map */}
        <div className="flex-1 h-full">
          <MapComponent
            zonas={zonas}
            selectedZone={selectedZone}
            onZoneSelect={setSelectedZone}
            onInmueblesLoaded={handleInmueblesLoaded}
            onSelectInmueble={handleSelectInmueble}
            onMapMove={handleMapMove}
            searchQuery={searchQuery}
            inmuebles={inmuebles}
          />
        </div>

        {/* Properties Panel - Right Side */}
        <AnimatePresence>
          {showPropertiesPanel && (
            <motion.div
              initial={{ x: 320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 320, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="hidden md:block w-80 bg-background-card border-l border-primary/10 overflow-y-auto shadow-2xl"
            >
              <div className="p-4 border-b border-primary/10 sticky top-0 bg-background-card z-10">
                <h2 className="text-lg font-bold text-white mb-1">
                  Propiedades Destacadas
                </h2>
                <p className="text-xs text-text-muted">
                  {searchQuery
                    ? `Resultados para "${searchQuery}"`
                    : "Las mejores oportunidades de inversión"}
                </p>
              </div>

              <div className="p-4 space-y-3">
                {isLoadingProperties ? (
                  <div className="text-center py-12">
                    <Loader2 className="w-8 h-8 text-primary mx-auto mb-3 animate-spin" />
                    <p className="text-sm text-text-muted">
                      Cargando propiedades...
                    </p>
                  </div>
                ) : featuredProperties.length === 0 ? (
                  <div className="text-center py-12">
                    <Building2 className="w-12 h-12 text-text-muted mx-auto mb-3 opacity-50" />
                    <p className="text-sm text-text-muted mb-1">
                      {searchQuery
                        ? "No se encontraron propiedades"
                        : "No hay propiedades cercanas"}
                    </p>
                    {searchQuery && (
                      <button
                        onClick={handleClearSearch}
                        className="text-xs text-primary hover:text-primary/80 transition-colors mt-2"
                      >
                        Limpiar búsqueda
                      </button>
                    )}
                  </div>
                ) : (
                  featuredProperties.map((property, index) => (
                    <motion.div
                      key={property.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-background rounded-xl overflow-hidden border border-primary/10 hover:border-primary/30 transition-all cursor-pointer group relative"
                      onClick={() => {
                        const fullProperty = inmuebles.find(
                          (p) => p.id === property.id
                        );
                        if (fullProperty) {
                          handleSelectInmueble(fullProperty);
                        }
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>

                      {/* Image */}
                      <div className="relative h-32 overflow-hidden">
                        <img
                          src={property.image}
                          alt={property.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => {
                            e.target.src =
                              "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop";
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                        {/* Distance Badge */}
                        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-primary" />
                          <span className="text-xs text-white font-medium">
                            {property.distance.toFixed(1)} km
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-3">
                        <h3 className="font-semibold text-white text-sm mb-1 line-clamp-2 group-hover:text-primary transition-colors">
                          {property.name}
                        </h3>
                        <p className="text-xs text-text-muted mb-2 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {property.location}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-primary">
                            {property.price}
                          </span>
                          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md group-hover:bg-primary group-hover:text-white transition-colors">
                            Ver detalles
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}

                {/* Upload Button */}
                {!isLoadingProperties && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="w-full py-3 bg-gradient-to-r from-primary to-secondary rounded-xl text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Subir Condominio
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Zone Panel - Overlay on mobile, slide on desktop */}
        <AnimatePresence>
          {selectedZone && (
            <motion.div
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-full md:w-96 z-[1000] pointer-events-auto"
            >
              <ZonePanel
                zone={selectedZone}
                nearbyProperties={nearbyProperties}
                onClose={() => setSelectedZone(null)}
                onSimulate={() => setShowSimulator(true)}
                onSelectProperty={handleSelectInmueble}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Simulator Modal */}
      <AnimatePresence>
        {showSimulator && selectedZone && (
          <SimulatorModal
            zone={selectedZone}
            onClose={() => setShowSimulator(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
