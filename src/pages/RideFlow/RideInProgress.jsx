import { useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Shield, Share2, PhoneCall, MessageSquare } from "lucide-react";

import RouteMap from "../Map/RouteMap";
import styles from "./RideInProgress.module.scss";

const RideInProgress = () => {
  const navigate = useNavigate();
  const ride = useSelector((state) => state.ride.currentRide);
  const status = ride?.status;

  // captain ended the trip
  useEffect(() => {
    if (status === "completed") navigate("/ride-completed", { replace: true });
  }, [status, navigate]);

  // empty after a page refresh
  if (!ride) return <Navigate to="/rider-home" replace />;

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
        <div className={styles.tripInfo}>
          <p>Heading to</p>
          <strong>{ride.destination.split(",")[0]}</strong>
        </div>
      </div>

      <div className={styles.mapActions}>
        <button type="button" className={styles.mapActionButton}>
          <Shield size={18} />
        </button>
        <button type="button" className={styles.mapActionButton}>
          <Share2 size={18} />
        </button>
      </div>

      <div className={styles.bottomSheet}>
        <div className={styles.handleWrapper}>
          <div className={styles.handle} />
        </div>

        <div className={styles.sheetContent}>
          <div className={styles.captain}>
            <div className={styles.avatar}>👨</div>

            <div className={styles.captainInfo}>
              <p>Your captain</p>
              <span>Ride in progress</span>
            </div>

            <div className={styles.contactActions}>
              <button type="button">
                <PhoneCall size={16} />
              </button>
              <button type="button">
                <MessageSquare size={16} />
              </button>
            </div>
          </div>

          <div className={styles.tripStats}>
            <div>
              <strong>{Math.round(ride.duration / 60)}</strong>
              <span>min trip</span>
            </div>

            <div className={styles.divider} />

            <div>
              <strong>{(ride.distance / 1000).toFixed(1)}</strong>
              <span>km trip</span>
            </div>

            <div className={styles.divider} />

            <div>
              <strong className={styles.fare}>₹{ride.fare}</strong>
              <span>fare</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RideInProgress;