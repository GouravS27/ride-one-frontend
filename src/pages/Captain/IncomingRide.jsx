import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { motion } from "framer-motion";

import CityMap from "../Auth/components/CityMap/CityMap";
import StatusBar from "./components/StatusBar";

import styles from "./IncomingRide.module.scss";

const IncomingRide = ({ theme = "dark", navigate }) => {
  const [countdown, setCountdown] = useState(15);

  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setTimeout(() => {
      setCountdown((current) => current - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  const progress = (countdown / 15) * 100;

  const isUrgent = countdown <= 5;

  return (
    <div className={styles.container}>
      {/* =========================================
          STATUS BAR
      ========================================== */}

      <StatusBar theme={theme} />

      {/* =========================================
          HEADER
      ========================================== */}

      <div className={styles.header}>
        <div className={styles.requestLabel}>
          <motion.div
            className={styles.pulse}
            animate={{
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
          />

          <p>New Ride Request</p>
        </div>

        <h1>Incoming request!</h1>

        {/* Timer */}
        <div className={styles.timerContainer}>
          <div className={styles.timerHeader}>
            <p>Auto-decline in</p>

            <p
              className={`${styles.countdown} ${
                isUrgent
                  ? styles.urgent
                  : ""
              }`}
            >
              {countdown}s
            </p>
          </div>

          <div className={styles.progressTrack}>
            <motion.div
              className={`${styles.progressBar} ${
                isUrgent
                  ? styles.progressUrgent
                  : ""
              }`}
              animate={{
                width: `${progress}%`,
              }}
              transition={{
                duration: 0.2,
              }}
            />
          </div>
        </div>
      </div>

      {/* =========================================
          MAP PREVIEW
      ========================================== */}

      <div className={styles.mapWrapper}>
        <CityMap
          theme={theme}
          variant="pickup"
        />
      </div>

      {/* =========================================
          RIDER INFORMATION
      ========================================== */}

      <div className={styles.content}>
        <div className={styles.riderCard}>
          {/* Rider Header */}
          <div className={styles.riderHeader}>
            <div className={styles.avatar}>
              👤
            </div>

            <div className={styles.riderInfo}>
              <p className={styles.riderName}>
                Priya Mehta
              </p>

              <div className={styles.rating}>
                ★★★★★
              </div>
            </div>

            <div className={styles.rideType}>
              Comfort
            </div>
          </div>

          {/* Route */}
          <div className={styles.route}>
            {/* Pickup */}
            <div className={styles.location}>
              <div
                className={`${styles.dot} ${styles.pickupDot}`}
              />

              <div>
                <p className={styles.locationLabel}>
                  Pickup · 0.8 km
                </p>

                <p className={styles.locationValue}>
                  Connaught Place, CP Inner Circle
                </p>
              </div>
            </div>

            {/* Destination */}
            <div className={styles.location}>
              <div
                className={`${styles.dot} ${styles.destinationDot}`}
              />

              <div>
                <p className={styles.locationLabel}>
                  Destination
                </p>

                <p className={styles.locationValue}>
                  India Gate, Rajpath, New Delhi
                </p>
              </div>
            </div>
          </div>

          {/* Trip Details */}
          <div className={styles.tripDetails}>
            <div className={styles.tripItem}>
              <p>3.4 km</p>
              <span>Trip distance</span>
            </div>

            <div className={styles.separator} />

            <div className={styles.tripItem}>
              <p>~14 min</p>
              <span>Duration</span>
            </div>

            <div className={styles.separator} />

            <div className={styles.tripItem}>
              <p className={styles.earnings}>
                ₹229
              </p>

              <span>Earnings</span>
            </div>
          </div>
        </div>

        {/* =====================================
            ACCEPT / DECLINE
        ====================================== */}

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.declineButton}
            onClick={() =>
              navigate("captain-dashboard")
            }
          >
            <X size={18} />
            Decline
          </button>

          <button
            type="button"
            className={styles.acceptButton}
            onClick={() =>
              navigate("navigate-pickup")
            }
          >
            <Check size={18} />
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default IncomingRide;