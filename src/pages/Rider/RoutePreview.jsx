import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ChevronLeft, Zap } from "lucide-react";

import CityMap from "../Auth/components/CityMap/CityMap";
import styles from "./RoutePreview.module.scss";
import { useTheme } from "../../context/useTheme";
import axiosApi from "../../api/api";
import { setFare } from "../../redux/slices/rideSlice";

// "Madhyamgram, West Bengal" -> "Madhyamgram"
const firstWord = (address = "") => address.split(/[\s,]+/)[0];

const RoutePreview = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);

  const { pickup, destination, distance, duration } = useSelector(
    (state) => state.ride,
  );

  // Redux is empty after a page refresh, so go back to search
  if (!pickup || !destination || !distance || !duration) {
    return <Navigate to="/destination-search" replace />;
  }

  const distanceInKm = distance.text; 
  const durationInMin = duration.text; 

  const handleSelectRide = async () => {
    try {
      setLoading(true);

      const { data } = await axiosApi.post("/ride/ride/get-fare", {
        pickup: pickup.address,
        destination: destination.address,
      });

      dispatch(setFare(data.fare));
      navigate("/ride-types");
    } catch (error) {
      console.error("Fare failed:", error);
      alert("Could not get the fare");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.map}>
        <CityMap theme={theme} variant="route" />
      </div>

      <div className={styles.topControls}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate("/destination-search")}
          aria-label="Go back"
        >
          <ChevronLeft size={22} />
        </button>
      </div>

      <div className={styles.pickupLabel}>
        <div className={styles.mapLabel}>
          📍 Pickup: {firstWord(pickup.address)}
        </div>
      </div>

      <div className={styles.destinationLabel}>
        <div className={styles.destinationBadge}>
          🏁 {firstWord(destination.address)}
        </div>
      </div>

      <div className={styles.bottomSheet}>
        <div className={styles.handleWrapper}>
          <div className={styles.handle} />
        </div>

        <div className={styles.sheetContent}>
          <div className={styles.routeHeader}>
            <p>Route</p>

            <h2>
              {firstWord(pickup.address)} → {firstWord(destination.address)}
            </h2>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <h5>Distance</h5>
              <strong>{distanceInKm}</strong>
            </div>

            <div className={styles.stat}>
              <h5>Duration</h5>
              <strong>{durationInMin}</strong>
            </div>
          </div>

          <button
            type="button"
            className={styles.primaryButton}
            onClick={handleSelectRide}
            disabled={loading}
          >
            <Zap size={18} />
            {loading ? "Getting fare..." : "Select Ride Type"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoutePreview;