import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { ChevronLeft, MapPin } from "lucide-react";

import axiosApi from "../../api/api";
import { setTrip  } from "../../redux/slices/rideSlice";

import styles from "./DestinationSearch.module.scss";

const savedPlaces = [
  { icon: "🏠", label: "Home" },
  { icon: "💼", label: "Work" },
  { icon: "⭐", label: "Saved" },
];


const DestinationSearch = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [pickupLocation, setPickupLocation] = useState("");
  const [destination, setDestination] = useState("");

  const [activeField, setActiveField] = useState("pickup");
  const [query, setQuery] = useState(""); // text being searched
  const [suggestions, setSuggestions] = useState([]); // empty at start
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [submitting, setSubmitting] = useState(false);

  const resetSearch = () => {
    setQuery("");
    setSuggestions([]);
    setStatus("idle");
  };

  const handleFocus = (field) => {
    setActiveField(field);
    resetSearch();
  };

  const handleType = (setValue, value) => {
    setValue(value);
    setQuery(value);
    setSuggestions([]);
    setStatus(value.trim().length >= 3 ? "loading" : "idle");
  };

  useEffect(() => {
    const input = query.trim();
    if (input.length < 3) return;

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        const response = await axiosApi.post(
          "/map/map/get-suggestions",
          { input },
          { signal: controller.signal },
        );

        setSuggestions([...new Set(response.data.suggestions)]);
        setStatus("done");
      } catch (error) {
        if (controller.signal.aborted) return; // user typed again

        console.error("Suggestions failed:", error);
        setStatus("error");
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleSelect = (place) => {
    if (activeField === "pickup") setPickupLocation(place);
    else setDestination(place);
    resetSearch();
  };

  const handleSearch = async () => {
  try {
    setSubmitting(true);

    const { data } = await axiosApi.post("/map/map/get-distance-time", {
      origin: pickupLocation.trim(),
      destination: destination.trim(),
    });

    dispatch(setTrip(data));
    navigate("/route-preview");
  } catch (error) {
    console.error("Distance and time failed:", error);
    alert("Could not find the route");
  } finally {
    setSubmitting(false);
  }
};

  const getMessage = () => {
    if (status === "loading") return "Searching...";
    if (status === "error") return "Could not load suggestions";
    if (status === "done" && suggestions.length === 0) return "No places found";
    if (suggestions.length === 0) return "Search for Suggestions";
    return null;
  };

  const message = getMessage();

  return (
    <div className={styles.container}>
      <div className={styles.searchSection}>
        <div className={styles.searchRow}>
          <button
            type="button"
            className={styles.backButton}
            onClick={() => navigate("/rider-home")}
            aria-label="Go back"
          >
            <ChevronLeft size={20} />
          </button>

          <div className={styles.inputs}>
            <div className={styles.inputWrapper}>
              <span className={`${styles.locationDot} ${styles.pickupDot}`} />
              <input
                type="text"
                placeholder="Pickup location"
                value={pickupLocation}
                onFocus={() => handleFocus("pickup")}
                onChange={(e) => handleType(setPickupLocation, e.target.value)}
                autoFocus
              />
            </div>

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
                onFocus={() => handleFocus("destination")}
                onChange={(e) => handleType(setDestination, e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className={styles.connector} />
      </div>

      <div className={styles.content}>
        <div className={styles.savedPlaces}>
          {savedPlaces.map(({ icon, label }) => (
            <button type="button" key={label} className={styles.savedPlace}>
              <span>{icon}</span>
              <span>{label}</span>
            </button>
          ))}
        </div>

        <section className={styles.section}>
          <p className={styles.sectionTitle}>Suggestions</p>

          {message && <p>{message}</p>}

          <div className={styles.list}>
            {suggestions.map((place) => (
              <button
                type="button"
                key={place}
                className={styles.listItem}
                onClick={() => handleSelect(place)}
              >
                <div className={styles.placeIcon}>📍</div>
                <div className={styles.placeInfo}>
                  <p>{place}</p>
                </div>
                <MapPin size={15} className={styles.trailingIcon} />
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className={styles.footerButton}>
        <button
          type="button"
          className={styles.loginButton}
          disabled={
            submitting || !pickupLocation.trim() || !destination.trim()
          }
          onClick={handleSearch}
        >
          {submitting ? "Searching..." : "Search for Rides"}
        </button>
      </div>
    </div>
  );
};

export default DestinationSearch;