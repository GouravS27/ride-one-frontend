import {
  AlertTriangle,
  MessageSquare,
  PhoneCall,
} from "lucide-react";

import styles from "./CaptainRideProgress.module.scss";

import CityMap from "../Auth/components/CityMap/CityMap";
import StatusBar from "./components/StatusBar";

const CaptainRideProgressScreen = ({ theme, navigate }) => {
  return (
    <div className={styles.container}>

      {/* Map */}
      <div className={styles.map}>
        <CityMap theme={theme} variant="tracking" />
      </div>

      <StatusBar theme={theme} transparent />

      {/* Top ride information */}
      <div className={styles.topBar}>
        <div className={styles.topCard}>

          <div className={styles.topContent}>

            <div className={styles.topInfo}>
              <p className={styles.topLabel}>
                Ride in progress
              </p>

              <p className={styles.destination}>
                India Gate · 2.1 km left
              </p>
            </div>

            <div className={styles.earning}>
              <p className={styles.earningAmount}>
                ₹229
              </p>

              <p className={styles.earningLabel}>
                current earning
              </p>
            </div>

          </div>

          {/* Progress */}
          <div className={styles.progressContainer}>
            <div className={styles.progressTrack}>
              <div className={styles.progress} />
            </div>
          </div>

        </div>
      </div>

      {/* Bottom sheet */}
      <div className={styles.bottomSheet}>

        {/* Handle */}
        <div className={styles.handleContainer}>
          <div className={styles.handle} />
        </div>

        <div className={styles.content}>

          {/* Rider */}
          <div className={styles.rider}>

            <div className={styles.avatar}>
              👤
            </div>

            <div className={styles.riderInfo}>
              <p className={styles.riderName}>
                Priya Mehta
              </p>

              <p className={styles.riderDestination}>
                India Gate, Rajpath
              </p>
            </div>

            <div className={styles.actions}>

              <button className={styles.actionButton}>
                <PhoneCall size={16} />
              </button>

              <button className={styles.actionButton}>
                <MessageSquare size={16} />
              </button>

            </div>

          </div>

          {/* Actions */}
          <div className={styles.buttons}>

            <button className={styles.reportButton}>
              <AlertTriangle
                size={16}
                className={styles.reportIcon}
              />
              Report
            </button>

            <button
              onClick={() =>
                navigate("captain-earnings")
              }
              className={styles.endButton}
            >
              End Trip
            </button>

          </div>

        </div>
      </div>

    </div>
  );
};

export default CaptainRideProgressScreen;