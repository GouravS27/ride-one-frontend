import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Star } from "lucide-react";

import styles from "./RateCaptain.module.scss";

const RateCaptain = () => {
  const navigate = useNavigate();

  const [rating, setRating] = useState(5);
  const [chips, setChips] = useState([]);
  const [tip, setTip] = useState("");

  const chipOptions = [
    "Great conversation",
    "Clean car",
    "Safe driving",
    "On time",
    "Professional",
    "Friendly",
  ];

  const ratingLabels = [
    "",
    "Poor",
    "Below average",
    "Average",
    "Good",
    "Excellent",
  ];

  const toggleChip = (chip) => {
    setChips((previous) =>
      previous.includes(chip)
        ? previous.filter((item) => item !== chip)
        : [...previous, chip]
    );
  };

  return (
    <div className={styles.container}>
      <main className={styles.content}>
        {/* =====================================
            CAPTAIN
        ====================================== */}
        <div className={styles.captain}>
          <div className={styles.avatar}>
            👨
          </div>

          <h1>Rate Rahul</h1>

          <p>
            Honda City · DL 3C AB 2024
          </p>

          {/* Star Rating */}
          <div className={styles.stars}>
            {[1, 2, 3, 4, 5].map(
              (star) => {
                const active =
                  star <= rating;

                return (
                  <motion.button
                    key={star}
                    type="button"
                    onClick={() =>
                      setRating(star)
                    }
                    whileTap={{
                      scale: 0.8,
                    }}
                    className={
                      styles.starButton
                    }
                  >
                    <Star
                      size={36}
                      strokeWidth={1.5}
                      fill={
                        active
                          ? "#F59E0B"
                          : "none"
                      }
                      className={
                        active
                          ? styles.activeStar
                          : styles.inactiveStar
                      }
                    />
                  </motion.button>
                );
              }
            )}
          </div>

          <p className={styles.ratingLabel}>
            {ratingLabels[rating]}
          </p>
        </div>

        {/* =====================================
            FEEDBACK
        ====================================== */}
        <section
          className={styles.section}
        >
          <h2>What went well?</h2>

          <div className={styles.chips}>
            {chipOptions.map((chip) => {
              const selected =
                chips.includes(chip);

              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() =>
                    toggleChip(chip)
                  }
                  className={`${styles.chip} ${
                    selected
                      ? styles.selectedChip
                      : ""
                  }`}
                >
                  {selected && "✓ "}
                  {chip}
                </button>
              );
            })}
          </div>
        </section>

        {/* =====================================
            TIP
        ====================================== */}
        <section
          className={`${styles.card} ${styles.tipCard}`}
        >
          <h2>
            Add a tip{" "}
            <span>(optional)</span>
          </h2>

          <div className={styles.tipOptions}>
            {["₹10", "₹20", "₹50", "₹100"].map(
              (amount) => {
                const selected =
                  tip === amount;

                return (
                  <button
                    key={amount}
                    type="button"
                    onClick={() =>
                      setTip(
                        selected
                          ? ""
                          : amount
                      )
                    }
                    className={`${styles.tipButton} ${
                      selected
                        ? styles.selectedTip
                        : ""
                    }`}
                  >
                    {amount}
                  </button>
                );
              }
            )}
          </div>

          {tip && (
            <div className={styles.tipMessage}>
              Adding {tip} tip for Rahul 🙌
            </div>
          )}
        </section>

        {/* =====================================
            COMMENT
        ====================================== */}
        <section
          className={styles.commentSection}
        >
          <textarea
            rows={3}
            placeholder="Leave a comment (optional)..."
          />
        </section>

        {/* =====================================
            SUBMIT
        ====================================== */}
        <button
          type="button"
          className={styles.submitButton}
          onClick={() =>
            navigate("/rider-home")
          }
        >
          Submit Review
        </button>
      </main>
    </div>
  );
};

export default RateCaptain;