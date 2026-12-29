import { useEffect } from "react";
import { motion } from "framer-motion";
import { Navigate, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Car, X } from "lucide-react";

import RouteMap from "../Map/RouteMap";
import styles from "./SearchCaptain.module.scss";

const vehicleNames = { motorcycle: "Bike", auto: "Auto", car: "Car" };

const SearchCaptain = () => {
  const navigate = useNavigate();
  const ride = useSelector((state) => state.ride.currentRide);
  const status = ride?.status;

  // a captain accepted
  useEffect(() => {
    if (status && status !== "pending") navigate("/captain-assigned");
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

      <div className={styles.searchAnimation}>
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            className={styles.ring}
            style={{ inset: -(index + 1) * 30 }}
            animate={{ opacity: [0.6, 0], scale: [1, 1.4] }}
            transition={{
              duration: 2,
              delay: index * 0.6,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        ))}

        <div className={styles.carCircle}>
          <Car size={28} />
        </div>
      </div>

      <div className={styles.bottomSheet}>
        <div className={styles.handleWrapper}>
          <div className={styles.handle} />
        </div>

        <div className={styles.sheetContent}>
          <div className={styles.loadingDots}>
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className={styles.loadingDot}
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                transition={{
                  duration: 1.2,
                  delay: index * 0.2,
                  repeat: Infinity,
                }}
              />
            ))}
          </div>

          <h2>Finding your captain</h2>
          <p className={styles.subtitle}>
            Matching you with the best driver nearby...
          </p>

          <div className={styles.rideInfo}>
            <span>
              {vehicleNames[ride.vehicleType]} · ₹{ride.fare}
            </span>
            <span>{ride.destination.split(",")[0]}</span>
          </div>

          <button
            type="button"
            className={styles.cancelButton}
            onClick={() => navigate("/ride-types")}
          >
            <X size={18} />
            Cancel Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchCaptain;