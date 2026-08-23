import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Car, X } from "lucide-react";

import CityMap from "../Auth/components/CityMap/CityMap";
import styles from "./SearchCaptain.module.scss";
import { useTheme } from "../../context/useTheme";

const SearchCaptain = () => {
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
          variant="pickup"
        />
      </div>

      {/* =====================================
          SEARCH ANIMATION
      ====================================== */}
      <div className={styles.searchAnimation}>
        {/* Rings */}
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            className={styles.ring}
            style={{
              inset: -(index + 1) * 30,
            }}
            animate={{
              opacity: [0.6, 0],
              scale: [1, 1.4],
            }}
            transition={{
              duration: 2,
              delay: index * 0.6,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        ))}

        {/* Car */}
        <div className={styles.carCircle}>
          <Car size={28} />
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
          {/* Animated dots */}
          <div className={styles.loadingDots}>
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className={styles.loadingDot}
                animate={{
                  opacity: [
                    0.3,
                    1,
                    0.3,
                  ],
                  scale: [
                    0.8,
                    1.2,
                    0.8,
                  ],
                }}
                transition={{
                  duration: 1.2,
                  delay: index * 0.2,
                  repeat: Infinity,
                }}
              />
            ))}
          </div>

          {/* Heading */}
          <h2>
            Finding your captain
          </h2>

          <p className={styles.subtitle}>
            Matching you with the best
            driver nearby...
          </p>

          {/* Ride information */}
          <div className={styles.rideInfo}>
            <span>
              Comfort · ₹229
            </span>

            <span>
              India Gate
            </span>
          </div>

          {/* Cancel */}
          <button
            type="button"
            className={styles.cancelButton}
            onClick={() =>
              navigate("/ride-types")
            }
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