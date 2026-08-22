import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  CheckCircle,
  Gift,
  Shield,
} from "lucide-react";

import styles from "./ConfirmRide.module.scss";

const ConfirmRide = () => {
  const navigate = useNavigate();

  const [payment, setPayment] = useState("upi");

  const paymentMethods = [
    {
      id: "upi",
      icon: "📱",
      label: "UPI — alex@paytm",
    },
    {
      id: "card",
      icon: "💳",
      label: "Visa •••• 4242",
    },
    {
      id: "cash",
      icon: "💵",
      label: "Cash",
    },
    {
      id: "wallet",
      icon: "👛",
      label: "RideX Wallet — ₹850",
    },
  ];

  const fareBreakdown = [
    ["Base fare", "₹80"],
    ["Distance (3.4 km × ₹14)", "₹48"],
    ["Surge (1.2×)", "₹26"],
    ["Platform fee", "₹5"],
  ];

  return (
    <div className={styles.container}>
      {/* =====================================
          HEADER
      ====================================== */}
      <header className={styles.header}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() =>
            navigate("/ride-types")
          }
          aria-label="Go back"
        >
          <ChevronLeft size={20} />
        </button>

        <div>
          <h1>Confirm ride</h1>
        </div>
      </header>

      {/* =====================================
          CONTENT
      ====================================== */}
      <main className={styles.content}>
        {/* =================================
            ROUTE CARD
        ================================== */}
        <div className={styles.card}>
          <div className={styles.route}>
            <div className={styles.routeIndicator}>
              <span
                className={styles.pickupDot}
              />

              <span
                className={styles.routeLine}
              />

              <span
                className={styles.dropDot}
              />
            </div>

            <div className={styles.routeDetails}>
              <div>
                <p className={styles.label}>
                  Pickup
                </p>

                <p className={styles.value}>
                  Connaught Place, New Delhi
                </p>
              </div>

              <div>
                <p className={styles.label}>
                  Drop-off
                </p>

                <p className={styles.value}>
                  India Gate, Rajpath, New Delhi
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =================================
            RIDE TYPE
        ================================== */}
        <div className={styles.card}>
          <div className={styles.rideType}>
            <span className={styles.rideIcon}>
              🚙
            </span>

            <div className={styles.rideInfo}>
              <p>Comfort</p>

              <span>
                4 seats · ~6 min away
              </span>
            </div>

            <button
              type="button"
              className={styles.changeButton}
              onClick={() =>
                navigate("/ride-types")
              }
            >
              Change
            </button>
          </div>
        </div>

        {/* =================================
            FARE BREAKDOWN
        ================================== */}
        <div className={styles.card}>
          <p className={styles.sectionTitle}>
            Fare Breakdown
          </p>

          <div className={styles.fareList}>
            {fareBreakdown.map(
              ([label, value]) => (
                <div
                  className={styles.fareRow}
                  key={label}
                >
                  <span>{label}</span>

                  <strong>{value}</strong>
                </div>
              )
            )}
          </div>

          <div className={styles.total}>
            <span>Total</span>

            <strong>₹229</strong>
          </div>
        </div>

        {/* =================================
            PAYMENT
        ================================== */}
        <div className={styles.card}>
          <p className={styles.sectionTitle}>
            Payment Method
          </p>

          <div className={styles.paymentList}>
            {paymentMethods.map(
              ({
                id,
                icon,
                label,
              }) => {
                const selected =
                  payment === id;

                return (
                  <button
                    type="button"
                    key={id}
                    className={`${styles.paymentItem} ${
                      selected
                        ? styles.selected
                        : ""
                    }`}
                    onClick={() =>
                      setPayment(id)
                    }
                  >
                    <span
                      className={
                        styles.paymentIcon
                      }
                    >
                      {icon}
                    </span>

                    <span
                      className={
                        styles.paymentLabel
                      }
                    >
                      {label}
                    </span>

                    {selected && (
                      <CheckCircle
                        size={17}
                        className={
                          styles.checkIcon
                        }
                      />
                    )}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* =================================
            PROMO
        ================================== */}
        <div className={styles.promo}>
          <Gift size={18} />

          <input
            type="text"
            placeholder="Add promo code"
          />

          <button type="button">
            Apply
          </button>
        </div>

        {/* =================================
            CONFIRM
        ================================== */}
        <button
          type="button"
          className={styles.confirmButton}
          onClick={() =>
            navigate("/searching-captain")
          }
        >
          <Shield size={18} />

          Confirm Ride — ₹229
        </button>
      </main>
    </div>
  );
};

export default ConfirmRide;