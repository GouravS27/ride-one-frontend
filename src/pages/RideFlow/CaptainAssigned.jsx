import { useNavigate } from "react-router-dom";
import {
  Star,
  Car,
  PhoneCall,
  MessageSquare,
  Share2,
  AlertTriangle,
} from "lucide-react";

import CityMap from "../Auth/components/CityMap/CityMap";
import styles from "./CaptainAssigned.module.scss";
import { useTheme } from "../../context/useTheme";

const CaptainAssigned = () => {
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
          variant="captain"
        />
      </div>

      {/* =====================================
          CAPTAIN ETA
      ====================================== */}
      <div className={styles.etaBadge}>
        <p>Captain · 4 min away</p>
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
              ETA BANNER
          ================================== */}
          <div className={styles.etaBanner}>
            <div className={styles.etaStatus}>
              <span />

              <p>
                Captain assigned!
              </p>
            </div>

            <strong>ETA 4 min</strong>
          </div>

          {/* =================================
              CAPTAIN CARD
          ================================== */}
          <div className={styles.captainCard}>
            <div className={styles.captainDetails}>
              {/* Avatar */}
              <div className={styles.avatarWrapper}>
                <div className={styles.avatar}>
                  👨
                </div>

                <span
                  className={styles.onlineDot}
                />
              </div>

              {/* Information */}
              <div className={styles.info}>
                <p className={styles.name}>
                  Rahul Sharma
                </p>

                <div className={styles.rating}>
                  <Star
                    size={13}
                    fill="#F59E0B"
                    className={
                      styles.star
                    }
                  />

                  <span>4.92</span>

                  <small>
                    · 3,241 trips
                  </small>
                </div>

                <div className={styles.vehicle}>
                  <Car size={13} />

                  <span>
                    Honda City · Silver
                  </span>
                </div>
              </div>

              {/* Number Plate */}
              <div className={styles.plate}>
                <strong>DL 3C</strong>
                <strong>AB 2024</strong>
              </div>
            </div>
          </div>

          {/* =================================
              ACTION BUTTONS
          ================================== */}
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

          {/* =================================
              BOTTOM ACTIONS
          ================================== */}
          <div className={styles.bottomActions}>
            <button
              type="button"
              className={styles.liveMapButton}
              onClick={() =>
                navigate(
                  "/ride-in-progress"
                )
              }
            >
              View Live Map
            </button>

            <button
              type="button"
              className={styles.safetyButton}
            >
              <AlertTriangle size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaptainAssigned;