import { useNavigate } from "react-router-dom";
import {
  Shield,
  Share2,
  PhoneCall,
  MessageSquare,
} from "lucide-react";

import CityMap from "../Auth/components/CityMap/CityMap";
import styles from "./RideInProgress.module.scss";
import { useTheme } from "../../context/useTheme";

const RideInProgress = () => {
  const navigate = useNavigate();
  const {theme} = useTheme();

  return (
    <div className={styles.container}>
      {/* =====================================
          FULL SCREEN MAP
      ====================================== */}
      <div className={styles.map}>
        <CityMap
          theme={theme}
          variant="tracking"
        />
      </div>

      {/* =====================================
          TOP TRIP BAR
      ====================================== */}
      <div className={styles.topBar}>
        <div className={styles.tripInfo}>
          <p>Arriving at</p>

          <strong>
            India Gate · 8 min
          </strong>
        </div>

        <div className={styles.progressInfo}>
          <p>Trip progress</p>

          <div className={styles.progressRow}>
            <div className={styles.progressTrack}>
              <div
                className={
                  styles.progressValue
                }
              />
            </div>

            <span>40%</span>
          </div>
        </div>
      </div>

      {/* =====================================
          SAFETY / SHARE
      ====================================== */}
      <div className={styles.mapActions}>
        <button
          type="button"
          className={styles.mapActionButton}
        >
          <Shield size={18} />
        </button>

        <button
          type="button"
          className={styles.mapActionButton}
        >
          <Share2 size={18} />
        </button>
      </div>

      {/* =====================================
          BOTTOM SHEET
      ====================================== */}
      <div className={styles.bottomSheet}>
        {/* Handle */}
        <div className={styles.handleWrapper}>
          <div className={styles.handle} />
        </div>

        <div className={styles.sheetContent}>
          {/* =================================
              CAPTAIN MINI CARD
          ================================== */}
          <div className={styles.captain}>
            <div className={styles.avatar}>
              👨
            </div>

            <div className={styles.captainInfo}>
              <p>Rahul Sharma</p>

              <span>
                Honda City · DL 3C AB 2024
              </span>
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

          {/* =================================
              TRIP STATS
          ================================== */}
          <div className={styles.tripStats}>
            <div>
              <strong>8</strong>
              <span>min left</span>
            </div>

            <div className={styles.divider} />

            <div>
              <strong>2.1</strong>
              <span>km left</span>
            </div>

            <div className={styles.divider} />

            <div>
              <strong className={styles.fare}>
                ₹229
              </strong>

              <span>fare</span>
            </div>
          </div>

          {/* =================================
              SIMULATE ARRIVAL
          ================================== */}
          <button
            type="button"
            className={styles.arrivalButton}
            onClick={() =>
              navigate("/ride-completed")
            }
          >
            Simulate Arrival →
          </button>
        </div>
      </div>
    </div>
  );
};

export default RideInProgress;