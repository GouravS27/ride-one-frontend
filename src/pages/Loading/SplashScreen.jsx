import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "../../context/useTheme";
import styles from "./SplashScreen.module.scss";

const SplashScreen = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/welcome");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  const isDark = theme === "dark";

  return (
    <div className={`${styles.container} ${isDark ? styles.dark : styles.light}`}>
      <div className={styles.background}>
        <div className={styles.primaryGlow} />
        <div className={styles.accentGlow} />
      </div>

      <motion.div
        className={styles.content}
        initial={{ opacity: 0, scale: 0.85, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className={styles.logoWrapper}>
          <div className={styles.logo}>
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 36L20 12L32 28L40 18"
                stroke="white"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="40" cy="18" r="4" fill="white" />
              <circle cx="8" cy="36" r="3" fill="rgba(255,255,255,0.6)" />
            </svg>
          </div>

          <div className={styles.glowRing} />
        </div>

        <div className={styles.brand}>
          <h1>
            Ride<span>X</span>
          </h1>
          <p>Move smarter. Live better.</p>
        </div>
      </motion.div>

      <motion.div
        className={styles.loadingTrack}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.3 }}
      >
        <motion.div
          className={styles.loadingBar}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
};

export default SplashScreen;
