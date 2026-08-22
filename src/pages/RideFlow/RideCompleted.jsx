import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  CheckCircle,
  Share2,
  Award,
  Star,
} from "lucide-react";

import styles from "./RideCompleted.module.scss";

const RideCompleted = () => {
  const navigate = useNavigate();

  const tripDetails = [
    ["Distance", "3.4 km"],
    ["Duration", "14 min"],
    ["Pickup", "Connaught Place"],
    ["Drop-off", "India Gate"],
  ];

  return (
    <div className={styles.container}>
      <main className={styles.content}>
        {/* =====================================
            SUCCESS
        ====================================== */}
        <div className={styles.success}>
          <motion.div
            className={styles.successIcon}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
            }}
          >
            <CheckCircle size={44} />
          </motion.div>

          <h1>You arrived!</h1>

          <p>
            India Gate, New Delhi
          </p>
        </div>

        {/* =====================================
            FARE CARD
        ====================================== */}
        <div className={styles.card}>
          <div className={styles.fareHeader}>
            <p>Total Fare</p>

            <strong>₹229</strong>

            <span>
              Paid via UPI
            </span>
          </div>

          <div className={styles.tripDetails}>
            {tripDetails.map(
              ([label, value]) => (
                <div
                  key={label}
                  className={
                    styles.detailRow
                  }
                >
                  <span>{label}</span>

                  <strong>{value}</strong>
                </div>
              )
            )}
          </div>
        </div>

        {/* =====================================
            SHARE / RECEIPT
        ====================================== */}
        <div className={styles.secondaryActions}>
          <button type="button">
            <Share2 size={16} />
            Share
          </button>

          <button type="button">
            <Award
              size={16}
              className={styles.awardIcon}
            />
            Receipt
          </button>
        </div>

        {/* =====================================
            RATE CAPTAIN
        ====================================== */}
        <button
          type="button"
          className={styles.rateButton}
          onClick={() =>
            navigate("/rate-captain")
          }
        >
          <Star size={18} />
          Rate Your Captain
        </button>
      </main>
    </div>
  );
};

export default RideCompleted;