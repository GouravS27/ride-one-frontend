import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AlertTriangle, MessageSquare, PhoneCall } from "lucide-react";

import RouteMap from "../Map/RouteMap";
import axiosApi from "../../api/api";
import { setActiveRide } from "../../redux/slices/captainSlice";
import styles from "./CaptainRideProgress.module.scss";

const CaptainRideProgressScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const ride = useSelector((state) => state.captain.activeRide);
  const [loading, setLoading] = useState(false);

  // empty after a page refresh
  if (!ride) return <Navigate to="/captain-dashboard" replace />;

  const endTrip = async () => {
    try {
      setLoading(true);

      const { data } = await axiosApi.post("/ride/ride/end-ride", {
        rideId: ride._id,
      });

      dispatch(setActiveRide(data)); // status: completed
      navigate("/earnings");
    } catch (error) {
      alert(error.response?.data?.message || "Could not end the ride");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.map}>
        <RouteMap
          pickup={{
            lat: ride.pickupLat ?? 12.9716,
            lng: ride.pickupLng ?? 77.5946,
          }}
          destination={{
            lat: ride.destinationLat ?? 12.9352,
            lng: ride.destinationLng ?? 77.6245,
          }}
        />
      </div>

      <div className={styles.topBar}>
        <div className={styles.topCard}>
          <div className={styles.topContent}>
            <div className={styles.topInfo}>
              <p className={styles.topLabel}>Ride in progress</p>
              <p className={styles.destination}>
                {ride.destination.split(",")[0]} ·{" "}
                {(ride.distance / 1000).toFixed(1)} km trip
              </p>
            </div>

            <div className={styles.earning}>
              <p className={styles.earningAmount}>₹{ride.fare}</p>
              <p className={styles.earningLabel}>ride fare</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottomSheet}>
        <div className={styles.handleContainer}>
          <div className={styles.handle} />
        </div>

        <div className={styles.content}>
          <div className={styles.rider}>
            <div className={styles.avatar}>👤</div>

            <div className={styles.riderInfo}>
              <p className={styles.riderName}>Rider</p>
              <p className={styles.riderDestination}>{ride.destination}</p>
            </div>

            <div className={styles.actions}>
              <button type="button" className={styles.actionButton}>
                <PhoneCall size={16} />
              </button>
              <button type="button" className={styles.actionButton}>
                <MessageSquare size={16} />
              </button>
            </div>
          </div>

          <div className={styles.buttons}>
            <button type="button" className={styles.reportButton}>
              <AlertTriangle size={16} className={styles.reportIcon} />
              Report
            </button>

            <button
              type="button"
              className={styles.endButton}
              onClick={endTrip}
              disabled={loading}
            >
              {loading ? "Ending..." : "End Trip"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaptainRideProgressScreen;