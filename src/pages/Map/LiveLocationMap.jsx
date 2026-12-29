import { useEffect, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Circle,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import axiosApi from "../../api/api";

// "Madhyamgram, Sodepur-Barasat Road, ..." -> "Madhyamgram Sodepur-Barasat"
const firstTwoWords = (text) => text.split(/[\s,]+/).slice(0, 2).join(" ");

// keep the map centred on the marker
const Follow = ({ position }) => {
  const map = useMap();

  useEffect(() => {
    map.setView(position);
  }, [map, position]);

  return null;
};

const LiveLocationMap = ({ onChange }) => {
  const [position, setPosition] = useState(null); // [lat, lng]
  const [accuracy, setAccuracy] = useState(0); // meters
  const [address, setAddress] = useState("");
  const [error, setError] = useState(() =>
    navigator.geolocation
      ? ""
      : "Live location is not supported by this browser.",
  );
  const lastLookup = useRef(null);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (!navigator.geolocation) return undefined;

    let active = true;

    const lookup = async (lat, lng) => {
      const point = L.latLng(lat, lng);
      // ask for a new name only after moving 50 m
      if (lastLookup.current?.distanceTo(point) < 50) return;
      lastLookup.current = point;

      onChangeRef.current?.({
        address: "",
        lat,
        lng,
      });

      try {
        const { data } = await axiosApi.post("/map/map/reverse-geocode", {
          lat,
          lng,
        });
        if (!active) return;

        setAddress(data.address);
        onChangeRef.current?.({
          address: data.address,
          lat: data.lat ?? lat,
          lng: data.lng ?? lng,
        });
      } catch (err) {
        if (!active) return;
        console.error("Address lookup failed:", err);
        lastLookup.current = null; // try again on the next update
      }
    };

    const watchId = navigator.geolocation.watchPosition(
      ({ coords }) => {
        if (!active) return;
        setError("");
        setPosition([coords.latitude, coords.longitude]);
        setAccuracy(coords.accuracy);
        lookup(coords.latitude, coords.longitude);
      },
      (err) => {
        if (!active) return;
        setError(err.message || "Unable to access your location.");
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      },
    );

    return () => {
      active = false;
      navigator.geolocation.clearWatch(watchId);
    };
  }, []);

  if (!position) return <p>{error || "Finding your location..."}</p>;

  return (
    <div style={{ position: "relative", height: "100%" }}>
      <MapContainer
        center={position}
        zoom={17}
        style={{ height: "100%", zIndex: 0 }}
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <Circle center={position} radius={accuracy} weight={1} />
        <CircleMarker center={position} radius={8} fillOpacity={1} />
        <Follow position={position} />
      </MapContainer>

      <p
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: "translateX(-50%)",
          whiteSpace: "nowrap",
          background: "#1c1b29",
          color: "#fff",
          padding: "6px 12px",
          borderRadius: 8,
        }}
      >
        {address ? firstTwoWords(address) : "Getting address..."}
      </p>
    </div>
  );
};

export default LiveLocationMap;