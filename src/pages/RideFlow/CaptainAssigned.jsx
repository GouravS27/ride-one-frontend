import { useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Car,
  PhoneCall,
  MessageSquare,
  Share2,
  AlertTriangle,
} from "lucide-react";

import RouteMap from "../Map/RouteMap";
import styles from "./CaptainAssigned.module.scss";

const CaptainAssigned = () => {
  const navigate = useNavigate();
  const ride = useSelector((state) => state.ride.currentRide);
  const status = ride?.status;

  // captain entered the correct OTP
  useEffect(() => {
    if (status === "ongoing") navigate("/ride-in-progress");
  }, [status, navigate]);

  if (!ride) return <Navigate to="/destination-search" replace />;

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

      <div className={styles.etaBadge}>
        <p>Captain is on the way</p>
      </div>

      <div className={styles.bottomSheet}>
        <div className={styles.handleWrapper}>
          <div className={styles.handle} />
        </div>

        <div className={styles.sheetContent}>
          <div className={styles.etaBanner}>
            <div className={styles.etaStatus}>
              <span />
              <p>Captain assigned!</p>
            </div>
            <strong>OTP {ride.otp}</strong>
          </div>

          <div className={styles.captainCard}>
            <div className={styles.captainDetails}>
              <div className={styles.avatarWrapper}>
                <div className={styles.avatar}>👨</div>
                <span className={styles.onlineDot} />
              </div>

              <div className={styles.info}>
                <p className={styles.name}>Your captain</p>
                <div className={styles.vehicle}>
                  <Car size={13} />
                  <span>
                    {ride.pickup.split(",")[0]} →{" "}
                    {ride.destination.split(",")[0]}
                  </span>
                </div>
              </div>

              <div className={styles.plate}>
                <strong>₹{ride.fare}</strong>
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <button type="button">
              <PhoneCall size={20} />
              <span>Call</span>
            </button>
            <button type="button">
              <MessageSquare size={20} />
              <span>Message</span>
            </button>
            <button type="button">
              <Share2 size={20} />
              <span>Share</span>
            </button>
          </div>

          <div className={styles.bottomActions}>
            <button
              type="button"
              className={styles.liveMapButton}
              onClick={() => navigate("/ride-in-progress")}
            >
              View Live Map
            </button>
            <button type="button" className={styles.safetyButton}>
              <AlertTriangle size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaptainAssigned;