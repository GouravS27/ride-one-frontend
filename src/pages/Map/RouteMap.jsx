import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Polyline,
  AttributionControl,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

// zoom so that the whole route is visible
const FitRoute = ({ points }) => {
  const map = useMap();

  useEffect(() => {
    if (points?.length) map.fitBounds(points, { padding: [60, 60] });
  }, [map, points]);

  return null;
};

const RouteMap = ({ pickup, destination }) => {
  const [route, setRoute] = useState(null);

  useEffect(() => {
    if (!pickup || !destination) return;

    const controller = new AbortController();
    // OSRM wants lng,lat
    const url = `https://router.project-osrm.org/route/v1/driving/${pickup.lng},${pickup.lat};${destination.lng},${destination.lat}?overview=full&geometries=geojson`;

    fetch(url, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        const coords = data.routes?.[0]?.geometry.coordinates;
        // Leaflet wants [lat, lng]
        if (coords) setRoute(coords.map(([lng, lat]) => [lat, lng]));
      })
      .catch((err) => {
        if (err.name !== "AbortError") console.error("Route failed:", err);
      });

    return () => controller.abort();
  }, [pickup?.lat, pickup?.lng, destination?.lat, destination?.lng]);

  const start = [pickup.lat, pickup.lng];
  const end = [destination.lat, destination.lng];

  return (
    <MapContainer
      center={start}
      zoom={13}
      zoomControl={false}
      attributionControl={false}
      style={{ width: "100%", height: "100%", zIndex: 0 }}
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      <AttributionControl position="topright" />

      {route && <Polyline positions={route} color="#4f46e5" weight={5} />}
      <CircleMarker center={start} radius={8} color="#10b981" fillOpacity={1} />
      <CircleMarker center={end} radius={8} color="#ef4444" fillOpacity={1} />

      <FitRoute points={route ?? [start, end]} />
    </MapContainer>
  );
};

export default RouteMap;