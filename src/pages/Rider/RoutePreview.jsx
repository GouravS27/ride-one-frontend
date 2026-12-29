import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ChevronLeft, Zap } from "lucide-react";

import RouteMap from "../Map/RouteMap";
import styles from "./RoutePreview.module.scss";
import axiosApi from "../../api/api";
import { setFare } from "../../redux/slices/rideSlice";

// "Madhyamgram, West Bengal" -> "Madhyamgram"
const firstWord = (address = "") => address.split(/[\s,]+/)[0];

const RoutePreview = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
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
        <RouteMap pickup={pickup} destination={destination} />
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