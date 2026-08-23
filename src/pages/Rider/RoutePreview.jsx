import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  Zap,
} from "lucide-react";

import CityMap from "../Auth/components/CityMap/CityMap";
import styles from "./RoutePreview.module.scss";
import { useTheme } from "../../context/useTheme";

const RoutePreview = () => {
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
          variant="route"
        />
      </div>

      {/* =====================================
          BACK BUTTON
      ====================================== */}
      <div className={styles.topControls}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() =>
            navigate("/destination-search")
          }
        >
          <ChevronLeft size={20} />
        </button>
      </div>

      {/* =====================================
          PICKUP LABEL
      ====================================== */}
      <div className={styles.pickupLabel}>
        <div className={styles.mapLabel}>
          📍 Pickup: Connaught Place
        </div>
      </div>

      {/* =====================================
          DESTINATION LABEL
      ====================================== */}
      <div className={styles.destinationLabel}>
        <div className={styles.destinationBadge}>
          🏁 India Gate
        </div>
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
          {/* Route heading */}
          <div className={styles.routeHeader}>
            <p>Route</p>

            <h2>
              Connaught Pl → India Gate
            </h2>
          </div>

          {/* Route stats */}
          <div className={styles.stats}>
            <div className={styles.stat}>
              <strong>3.4</strong>
              <span>km</span>
            </div>

            <div className={styles.stat}>
              <strong>12</strong>
              <span>min ETA</span>
            </div>

            <div className={styles.stat}>
              <strong className={styles.fare}>
                ₹149
              </strong>
              <span>est. fare</span>
            </div>
          </div>

          {/* Select Ride */}
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() =>
              navigate("/ride-types")
            }
          >
            <Zap size={18} />
            Select Ride Type
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoutePreview;