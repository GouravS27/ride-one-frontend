import {
  Navigation,
  PhoneCall,
  MessageSquare,
} from "lucide-react";

import styles from "./NavigatePickup.module.scss";

import CityMap from "../Auth/components/CityMap/CityMap";
import StatusBar from "./components/StatusBar";

const NavigatePickupScreen = ({ theme, navigate }) => {
  return (
    <div className={styles.container}>

      {/* Map */}
      <div className={styles.map}>
        <CityMap theme={theme} variant="captain" />
      </div>

      <StatusBar theme={theme} transparent />

      {/* Pickup navigation header */}
      <div className={styles.topBar}>
        <div className={styles.topCard}>

          <div className={styles.statusDot} />

          <div className={styles.topInfo}>
            <p className={styles.topLabel}>
              Heading to pickup
            </p>

            <p className={styles.topDestination}>
              Connaught Place · 0.8 km · 3 min
            </p>
          </div>

          <button className={styles.navigationButton}>
            <Navigation size={16} />
          </button>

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

              {/* Replace with your Stars component */}
              <div>⭐⭐⭐⭐⭐</div>
            </div>

            <div className={styles.actions}>

              <button className={styles.actionButton}>
                <PhoneCall size={18} />
              </button>

              <button className={styles.actionButton}>
                <MessageSquare size={18} />
              </button>

            </div>

          </div>

          {/* Ride information */}
          <div className={styles.rideInfo}>

            <div className={styles.infoCard}>
              <p className={styles.infoValue}>
                0.8 km
              </p>

              <p className={styles.infoLabel}>
                to pickup
              </p>
            </div>

            <div className={styles.infoCard}>
              <p className={styles.infoValue}>
                ~3 min
              </p>

              <p className={styles.infoLabel}>
                ETA
              </p>
            </div>

            <div className={styles.infoCard}>
              <p
                className={`${styles.infoValue} ${styles.earning}`}
              >
                ₹229
              </p>

              <p className={styles.infoLabel}>
                earning
              </p>
            </div>

          </div>

          {/* Arrived */}
          <button
            className={styles.arrivedButton}
            onClick={() =>
              navigate("captain-ride-progress")
            }
          >
            I Arrived at Pickup
          </button>

        </div>
      </div>

    </div>
  );
};

export default NavigatePickupScreen;