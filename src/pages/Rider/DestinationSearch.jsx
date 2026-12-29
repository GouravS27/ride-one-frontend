
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ChevronLeft, MapPin, Navigation } from "lucide-react";

import axiosApi from "../../api/api";
import { setPickup, setTrip } from "../../redux/slices/rideSlice";

import styles from "./DestinationSearch.module.scss";

const DestinationSearch = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const savedPickup = useSelector((state) => state.ride.pickup);

  const [pickupLocation, setPickupLocation] = useState(
    savedPickup?.address || "",
  );
  const [destination, setDestination] = useState("");

  const [activeField, setActiveField] = useState("pickup");
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [status, setStatus] = useState("idle");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (savedPickup?.address) return;
    if (!navigator.geolocation) return;

    let active = true;

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const { data } = await axiosApi.post("/map/map/reverse-geocode", {
            lat: coords.latitude,
            lng: coords.longitude,
          });

          if (!active) return;
          setPickupLocation(data.address);
          dispatch(
            setPickup({
              address: data.address,
              lat: data.lat ?? coords.latitude,
              lng: data.lng ?? coords.longitude,
            }),
          );
        } catch (error) {
          console.error("Current pickup lookup failed:", error);
        }
      },
      (error) => console.error("Pickup geolocation failed:", error),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 },
    );

    return () => {
      active = false;
    };
  }, [dispatch, savedPickup?.address]);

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
          { signal: controller.signal }
        );

        setSuggestions([...new Set(response.data.suggestions)]);
        setStatus("done");
      } catch (error) {
        if (controller.signal.aborted) return;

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
    if (activeField === "pickup") {
      setPickupLocation(place);
    } else {
      setDestination(place);
    }

    resetSearch();
  };

  const handleSearch = async () => {
    try {
      setSubmitting(true);

      const hasExactPickup =
        savedPickup?.address === pickupLocation.trim() &&
        typeof savedPickup.lat === "number" &&
        typeof savedPickup.lng === "number";

      const { data } = await axiosApi.post(
        "/map/map/get-distance-time",
        {
          origin: pickupLocation.trim(),
          destination: destination.trim(),
          originLat: hasExactPickup ? savedPickup.lat : undefined,
          originLng: hasExactPickup ? savedPickup.lng : undefined,
        }
      );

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
    if (status === "loading") return "Searching for places...";
    if (status === "error") return "Could not load suggestions";
    if (status === "done" && suggestions.length === 0) {
      return "No places found";
    }
    if (suggestions.length === 0 && query.trim().length < 3) {
      return "Start typing to discover places";
    }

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
            <ChevronLeft size={22} />
          </button>

          <div className={styles.inputs}>
            <div className={styles.inputWrapper}>
              <span className={`${styles.locationDot} ${styles.pickupDot}`} />

              <input
                type="text"
                placeholder="Pickup location"
                value={pickupLocation}
                onFocus={() => handleFocus("pickup")}
                onChange={(e) =>
                  handleType(setPickupLocation, e.target.value)
                }
                autoFocus
                className={styles.input}
              />
            </div>

            <div className={`${styles.inputWrapper} ${styles.destinationInput}`}>
              <span
                className={`${styles.locationDot} ${styles.destinationDot}`}
              />

              <input
                type="text"
                placeholder="Where to?"
                value={destination}
                className={styles.input}
                onFocus={() => handleFocus("destination")}
                onChange={(e) =>
                  handleType(setDestination, e.target.value)
                }
              />
            </div>
          </div>
        </div>

        <div className={styles.connector} />
      </div>

      <div className={styles.content}>
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionTitle}>Suggestions</p>
          </div>

          {message && (
            <div className={styles.emptyState}>
              <MapPin size={22} />
              <span className={styles.input}>{message}</span>
            </div>
          )}

          <div className={styles.list}>
            {suggestions.map((place) => (
              <button
                type="button"
                key={place}
                className={styles.listItem}
                onClick={() => handleSelect(place)}
              >
                <div className={styles.placeIcon}>
                  <MapPin size={22} />
                </div>

                <div className={styles.placeInfo}>
                  <p>{place}</p>
                </div>

                <div className={styles.trailingIcon}>
                  <Navigation size={18} />
                </div>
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
            submitting ||
            !pickupLocation.trim() ||
            !destination.trim()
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
