import { useState } from "react";
import {
  Car,
  DollarSign,
  Star,
} from "lucide-react";

import CityMap from "../Auth/components/CityMap/CityMap";

import styles from "./CaptainDashboard.module.scss";
import StatusBar from "./components/StatusBar";
import CaptainNav from "./components/CaptainNav";

const CaptainDashboard = ({ theme = "dark", navigate }) => {
  const [online, setOnline] = useState(true);

  const stats = [
    {
      label: "Earnings",
      value: "₹1,840",
      icon: DollarSign,
      type: "earnings",
    },
    {
      label: "Rides",
      value: "12",
      icon: Car,
      type: "rides",
    },
    {
      label: "Rating",
      value: "4.92",
      icon: Star,
      type: "rating",
    },
  ];

  const quickStats = [
    {
      label: "Online",
      value: "4h 23m",
    },
    {
      label: "Accepted",
      value: "92%",
    },
    {
      label: "Cancelled",
      value: "2%",
    },
  ];

  return (
    <div className={styles.container}>
      {/* =====================================
          MAP
      ====================================== */}

      <div className={styles.map}>
        <CityMap
          theme={theme}
          variant="home"
        />
      </div>

      <StatusBar
        theme={theme}
        transparent
      />

      {/* =====================================
          ONLINE STATUS
      ====================================== */}

      <div className={styles.statusWrapper}>
        <div className={styles.statusCard}>
          <div className={styles.statusInfo}>
            <div
              className={`${styles.statusIcon} ${
                online
                  ? styles.online
                  : styles.offline
              }`}
            >
              <Car size={20} />
            </div>

            <div>
              <p className={styles.statusTitle}>
                {online
                  ? "You are Online"
                  : "You are Offline"}
              </p>

              <p className={styles.statusSubtitle}>
                {online
                  ? "Ready to accept rides"
                  : "Not accepting rides"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOnline(!online)}
            className={`${styles.toggle} ${
              online
                ? styles.toggleOn
                : styles.toggleOff
            }`}
          >
            <span
              className={`${styles.toggleKnob} ${
                online
                  ? styles.knobRight
                  : styles.knobLeft
              }`}
            />
          </button>
        </div>
      </div>

      {/* =====================================
          BOTTOM PANEL
      ====================================== */}

      <div className={styles.bottomPanel}>
        {/* Handle */}
        <div className={styles.handleWrapper}>
          <div className={styles.handle} />
        </div>

        <div className={styles.panelContent}>
          {/* =================================
              TODAY'S STATS
          ================================== */}

          <div className={styles.statsGrid}>
            {stats.map(
              ({
                label,
                value,
                icon: Icon,
                type,
              }) => (
                <div
                  key={label}
                  className={`${styles.statCard} ${
                    styles[type]
                  }`}
                >
                  <Icon
                    size={18}
                    className={styles.statIcon}
                  />

                  <p className={styles.statValue}>
                    {value}
                  </p>

                  <p className={styles.statLabel}>
                    {label}
                  </p>
                </div>
              )
            )}
          </div>

          {/* =================================
              ACCEPT RIDE CTA
          ================================== */}

          <button
            type="button"
            className={styles.acceptButton}
            onClick={() =>
              navigate("incoming-ride")
            }
          >
            Wait for Next Ride
          </button>

          {/* =================================
              QUICK STATS
          ================================== */}

          <div className={styles.quickStats}>
            {quickStats.map(
              ({ label, value }, index) => (
                <div
                  key={label}
                  className={`${styles.quickStat} ${
                    index > 0
                      ? styles.withBorder
                      : ""
                  }`}
                >
                  <p className={styles.quickValue}>
                    {value}
                  </p>

                  <p className={styles.quickLabel}>
                    {label}
                  </p>
                </div>
              )
            )}
          </div>
        </div>

        {/* Captain Navigation */}
        <CaptainNav
          active="captain-dashboard"
          navigate={navigate}
        />
      </div>
    </div>
  );
};

export default CaptainDashboard;