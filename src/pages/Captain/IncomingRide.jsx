import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Check, X } from "lucide-react";
import { motion } from "framer-motion";

import RouteMap from "../Map/RouteMap";
import axiosApi from "../../api/api";
import {
  setActiveRide,
  setIncomingRide,
} from "../../redux/slices/captainSlice";
import styles from "./IncomingRide.module.scss";

const IncomingRide = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const ride = useSelector((state) => state.captain.incomingRide);
  const [countdown, setCountdown] = useState(15);
  const [loading, setLoading] = useState(false);
  const leaving = useRef(false);

  const decline = () => {
    leaving.current = true;
    dispatch(setIncomingRide(null));
    navigate("/captain-dashboard");
  };

  useEffect(() => {
    if (leaving.current || loading) return;

    // no ride, or time is over
    if (!ride || countdown <= 0) {
      leaving.current = true;
      dispatch(setIncomingRide(null));
      navigate("/captain-dashboard");
      return;
    }

    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [ride, countdown, loading, dispatch, navigate]);

  const accept = async () => {
    try {
      setLoading(true);
      const { data } = await axiosApi.post("/ride/ride/confirm", {
        rideId: ride._id,
      });
      leaving.current = true;
      dispatch(setActiveRide(data));
      navigate("/navigate-pickup");
    } catch (error) {
      alert(error.response?.data?.message || "Could not accept the ride");
      decline();
    }
  };

  if (!ride) return null;

  const isUrgent = countdown <= 5;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.requestLabel}>
          <motion.div
            className={styles.pulse}
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          <p>New Ride Request</p>
        </div>

        <h1>Incoming request!</h1>

        <div className={styles.timerContainer}>
          <div className={styles.timerHeader}>
            <p>Auto-decline in</p>
            <p
              className={`${styles.countdown} ${isUrgent ? styles.urgent : ""}`}
            >
              {countdown}s
            </p>
          </div>

          <div className={styles.progressTrack}>
            <motion.div
              className={`${styles.progressBar} ${
                isUrgent ? styles.progressUrgent : ""
              }`}
              animate={{ width: `${(countdown / 15) * 100}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>
        </div>
      </div>

      <div className={styles.mapWrapper}>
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

      <div className={styles.content}>
        <div className={styles.riderCard}>
          <div className={styles.riderHeader}>
            <div className={styles.avatar}>👤</div>
            <div className={styles.riderInfo}>
              <p className={styles.riderName}>Rider</p>
            </div>
            <div className={styles.rideType}>{ride.vehicleType}</div>
          </div>

          <div className={styles.route}>
            <div className={styles.location}>
              <div className={`${styles.dot} ${styles.pickupDot}`} />
              <div>
                <p className={styles.locationLabel}>Pickup</p>
                <p className={styles.locationValue}>{ride.pickup}</p>
              </div>
            </div>

            <div className={styles.location}>
              <div className={`${styles.dot} ${styles.destinationDot}`} />
              <div>
                <p className={styles.locationLabel}>Destination</p>
                <p className={styles.locationValue}>{ride.destination}</p>
              </div>
            </div>
          </div>

          <div className={styles.tripDetails}>
            <div className={styles.tripItem}>
              <p>{(ride.distance / 1000).toFixed(1)} km</p>
              <span>Trip distance</span>
            </div>
            <div className={styles.separator} />
            <div className={styles.tripItem}>
              <p>~{Math.round(ride.duration / 60)} min</p>
              <span>Duration</span>
            </div>
            <div className={styles.separator} />
            <div className={styles.tripItem}>
              <p className={styles.earnings}>₹{ride.fare}</p>
              <span>Earnings</span>
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.declineButton}
            onClick={decline}
            disabled={loading}
          >
            <X size={18} />
            Decline
          </button>

          <button
            type="button"
            className={styles.acceptButton}
            onClick={accept}
            disabled={loading}
          >
            <Check size={18} />
            {loading ? "Accepting..." : "Accept"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default IncomingRide;