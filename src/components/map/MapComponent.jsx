import { useEffect, useState, forwardRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import "leaflet.markercluster";
import { MapContainer, TileLayer, useMap, useMapEvents } from "react-leaflet";

/* =====================================================
   📏 Función para calcular distancia (Haversine)
===================================================== */
export function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // radio de la Tierra en km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

/* =====================================================
   Map Events Handler
===================================================== */
function MapEvents({ onMapMove, setMapCenter }) {
  useMapEvents({
    moveend: (e) => {
      const center = e.target.getCenter();
      if (onMapMove) {
        onMapMove(center);
      }
      setMapCenter(center);
    },
  });
  return null;
}

/* =====================================================
   Cluster Layer
===================================================== */
function ClusterLayer({ zonas, onZoneSelect, onMapMove }) {
  const map = useMap();

  useEffect(() => {
    if (!map || !zonas.length) return;
    const markers = L.markerClusterGroup();

    zonas.forEach((z) => {
      const marker = L.marker([z.latitud, z.longitud]);
      marker.bindPopup(
        `<b>${z.colonia}</b><br>URBI Score: ${z.urbi_score}<br>${z.explicacion}`
      );
      marker.on("click", () => {
        console.log('📍 Zona clickeada en mapa:', z.colonia, 'URBI Score:', z.urbi_score);
        onZoneSelect(z);
      });
      markers.addLayer(marker);
    });

    map.addLayer(markers);

    // Detectar movimiento del mapa
    map.on("moveend", () => {
      const center = map.getCenter();
      onMapMove(center);
    });

    return () => {
      map.removeLayer(markers);
      map.off("moveend");
    };
  }, [map, zonas, onZoneSelect, onMapMove]);

  return null;
}

/* =====================================================
   🏠 Capa de sugerencias de inmuebles
===================================================== */
function InmueblesLayer({ inmuebles, center, onSelectInmueble }) {
  const map = useMap();
  const [markersLayer, setMarkersLayer] = useState(null);
  const RADIUS_KM = 3;

  useEffect(() => {
    if (!map || !inmuebles.length) return;

    // Limpiar marcadores previos
    if (markersLayer) map.removeLayer(markersLayer);

    const newLayer = L.layerGroup();

    inmuebles.forEach((p) => {
      if (!p.latitud || !p.longitud) return;
      const dist = getDistanceKm(center.lat, center.lng, p.latitud, p.longitud);
      if (dist <= RADIUS_KM) {
        const icon = L.divIcon({
          html: `<div style="
              background:#ffb400;
              border-radius:50%;
              width:18px;height:18px;
              border:2px solid white;
              box-shadow:0 0 6px rgba(0,0,0,0.3);
          "></div>`,
          className: "",
          iconSize: [18, 18],
        });

        const popupHTML = `
          <div style="max-width:250px">
            <img src="${p.imagenes?.[0] || ""}" alt="img"
                 style="width:100%;height:120px;object-fit:cover;border-radius:6px;margin-bottom:6px;" />
            <b>${p.titulo || "Propiedad"}</b><br/>
            ${p.ubicacion || ""}<br/>
            <span style="color:#007bff;font-weight:bold">${p.precio || "Precio no disponible"}</span><br/>
            <a href="${p.url}" target="_blank" style="color:#ffb400;text-decoration:underline;">Ver en Inmuebles24</a>
          </div>`;

        const marker = L.marker([p.latitud, p.longitud], { icon }).bindPopup(
          popupHTML
        );
        marker.on("click", () => onSelectInmueble(p));
        newLayer.addLayer(marker);
      }
    });

    newLayer.addTo(map);
    setMarkersLayer(newLayer);

    return () => {
      map.removeLayer(newLayer);
    };
  }, [map, inmuebles, center, onSelectInmueble]);

  return null;
}

/* =====================================================
   Botón de Geolocalización
===================================================== */
function GeolocationButton() {
  const map = useMap();

  const handleGeolocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const userLatLng = [latitude, longitude];
        map.flyTo(userLatLng, 15); // Zoom a nivel de calle
        L.marker(userLatLng)
          .addTo(map)
          .bindPopup("<b>Estás aquí</b>")
          .openPopup();
      },
      (error) => {
        console.error("Error de geolocalización:", error);
        alert("No se pudo obtener tu ubicación.");
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );
  };

  return (
    <div className="leaflet-top leaflet-right" style={{ top: '80px', right: '10px' }}>
      <div className="leaflet-control leaflet-bar">
        <a href="#" onClick={(e) => { e.preventDefault(); handleGeolocation(); }} title="Mi Ubicación">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block', margin: 'auto', marginTop: '4px' }}><path d="M12 2L7 21l5-5 5 5z"/></svg>
        </a>
      </div>
    </div>
  );
}

/* =====================================================
   🗺️ Componente principal
===================================================== */
export const MapComponent = forwardRef(({ zonas, onZoneSelect, onSelectInmueble, onMapMove, inmuebles }, ref) => {
  const [mapCenter, setMapCenter] = useState({ lat: 19.4326, lng: -99.1332 });

  return (
    <MapContainer
      ref={ref}
      center={[19.4326, -99.1332]}
      zoom={12}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap contributors"
      />

      <ClusterLayer
        zonas={zonas}
        onZoneSelect={onZoneSelect}
        onMapMove={setMapCenter}
      />
      
      <MapEvents onMapMove={onMapMove} setMapCenter={setMapCenter} />
      
      <InmueblesLayer
        inmuebles={inmuebles}
        center={mapCenter}
        onSelectInmueble={onSelectInmueble}
      />
      <GeolocationButton />
    </MapContainer>
  );
});