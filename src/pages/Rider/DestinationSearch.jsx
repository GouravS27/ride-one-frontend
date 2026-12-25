import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Clock, MapPin } from "lucide-react";

import styles from "./DestinationSearch.module.scss";

const DestinationSearch = () => {
  const navigate = useNavigate();

  // Pickup location
  const [pickupLocation, setPickupLocation] = useState("");

  // Destination
  const [destination, setDestination] = useState("");

  const [loading, setLoading] = useState(false);

  const recent = [
    {
      icon: "🏛️",
      place: "India Gate, New Delhi",
      dist: "3.4 km",
    },
    {
      icon: "🛍️",
      place: "Saket District Centre",
      dist: "6.2 km",
    },
    {
      icon: "✈️",
      place: "IGI Airport, Terminal 3",
      dist: "22.1 km",
    },
  ];

  const suggestions = [
    {
      icon: "🏢",
      place: "Cyber Hub, Gurugram",
      dist: "14.5 km",
    },
    {
      icon: "🏥",
      place: "AIIMS Hospital",
      dist: "5.8 km",
    },
    {
      icon: "🎓",
      place: "IIT Delhi Campus",
      dist: "8.1 km",
    },
    {
      icon: "🏪",
      place: "Select Citywalk Mall",
      dist: "6.7 km",
    },
  ];

  const savedPlaces = [
    {
      icon: "🏠",
      label: "Home",
    },
    {
      icon: "💼",
      label: "Work",
    },
    {
      icon: "⭐",
      label: "Saved",
    },
  ];

  // const handleDestination = () => {
  //   navigate("/route-preview");
  // };

  return (
    <div className={styles.container}>
      {/* =====================================
          SEARCH HEADER
      ====================================== */}
      <div className={styles.searchSection}>
        <div className={styles.searchRow}>
          {/* Back */}
          <button
            type="button"
            className={styles.backButton}
            onClick={() => navigate("/rider-home")}
            aria-label="Go back"
          >
            <ChevronLeft size={20} />
          </button>

          <div className={styles.inputs}>
            {/* Pickup */}
            <div className={styles.inputWrapper}>
              <span className={`${styles.locationDot} ${styles.pickupDot}`} />

              <input
                type="text"
                placeholder="Pickup location"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
              />
            </div>

            {/* Destination */}
            <div
              className={`${styles.inputWrapper} ${styles.destinationInput}`}
            >
              <span
                className={`${styles.locationDot} ${styles.destinationDot}`}
              />

              <input
                type="text"
                placeholder="Where to?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                autoFocus
              />
            </div>
          </div>
        </div>

        {/* Connector */}
        <div className={styles.connector} />
      </div>

      {/* =====================================
          CONTENT
      ====================================== */}
      <div className={styles.content}>
        {/* Saved Places */}
        <div className={styles.savedPlaces}>
          {savedPlaces.map(({ icon, label }) => (
            <button
              type="button"
              key={label}
              className={styles.savedPlace}
              // onClick={handleDestination}
            >
              <span>{icon}</span>
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Recent */}
        <section className={styles.section}>
          <p className={styles.sectionTitle}>Recent</p>

          <div className={styles.list}>
            {recent.map(({ icon, place, dist }) => (
              <button
                type="button"
                key={place}
                className={styles.listItem}
                // onClick={handleDestination}
              >
                <div className={styles.placeIcon}>{icon}</div>

                <div className={styles.placeInfo}>
                  <p>{place}</p>
                  <span>{dist}</span>
                </div>

                <Clock size={15} className={styles.trailingIcon} />
              </button>
            ))}
          </div>
        </section>

        {/* Suggestions */}
        <section className={styles.section}>
          <p className={styles.sectionTitle}>Suggestions</p>

          <div className={styles.list}>
            {suggestions.map(({ icon, place, dist }) => (
              <button
                type="button"
                key={place}
                className={styles.listItem}
                // onClick={handleDestination}
              >
                <div className={styles.placeIcon}>{icon}</div>

                <div className={styles.placeInfo}>
                  <p>{place}</p>
                  <span>{dist}</span>
                </div>

                <MapPin size={15} className={styles.trailingIcon} />
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className={styles.footerButton}> 
        <button type="submit" className={styles.loginButton} disabled={loading} onClick={() => navigate("/route-preview")}>
          {loading ? "Searching..." : "Search for Rides"}
        </button>
      </div>
    </div>
  );
};

export default DestinationSearch;
