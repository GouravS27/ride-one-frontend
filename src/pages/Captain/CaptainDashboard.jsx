import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Car, DollarSign, Star } from "lucide-react";

import LiveLocationMap from "../Map/LiveLocationMap";
import CaptainNav from "./components/CaptainNav";
import { setCaptainLocation, setOnline } from "../../redux/slices/captainSlice";
import styles from "./CaptainDashboard.module.scss";

const stats = [
  { label: "Earnings", value: "₹1,840", icon: DollarSign, type: "earnings" },
  { label: "Rides", value: "12", icon: Car, type: "rides" },
  { label: "Rating", value: "4.92", icon: Star, type: "rating" },
];

const quickStats = [
  { label: "Online", value: "4h 23m" },
  { label: "Accepted", value: "92%" },
  { label: "Cancelled", value: "2%" },
];

const CaptainDashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { online, location, incomingRide } = useSelector(
    (state) => state.captain,
  );

  // open the popup when a new ride arrives
  useEffect(() => {
    if (incomingRide) navigate("/incoming-ride");
  }, [incomingRide, navigate]);

  const getSubtitle = () => {
    if (!online) return "Not accepting rides";
    if (!location) return "Getting your location...";
    return "Ready to accept rides";
  };

  return (
    <div className={styles.container}>
      <div className={styles.map}>
        <LiveLocationMap
          onChange={(place) => dispatch(setCaptainLocation(place))}
        />
      </div>

      <div className={styles.statusWrapper}>
        <div className={styles.statusCard}>
          <div className={styles.statusInfo}>
            <div
              className={`${styles.statusIcon} ${
                online ? styles.online : styles.offline
              }`}
            >
              <Car size={20} />
            </div>

            <div>
              <p className={styles.statusTitle}>
                {online ? "You are Online" : "You are Offline"}
              </p>
              <p className={styles.statusSubtitle}>{getSubtitle()}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => dispatch(setOnline(!online))}
            className={`${styles.toggle} ${
              online ? styles.toggleOn : styles.toggleOff
            }`}
            aria-label="Toggle online status"
          >
            <span
              className={`${styles.toggleKnob} ${
                online ? styles.knobRight : styles.knobLeft
              }`}
            />
          </button>
        </div>
      </div>

      <div className={styles.bottomPanel}>
        <div className={styles.handleWrapper}>
          <div className={styles.handle} />
        </div>

        <div className={styles.panelContent}>
          <div className={styles.statsGrid}>
            {stats.map(({ label, value, icon: Icon, type }) => (
              <div
                key={label}
                className={`${styles.statCard} ${styles[type]}`}
              >
                <Icon size={18} className={styles.statIcon} />
                <p className={styles.statValue}>{value}</p>
                <p className={styles.statLabel}>{label}</p>
              </div>
            ))}
          </div>

          <div className={styles.quickStats}>
            {quickStats.map(({ label, value }, index) => (
              <div
                key={label}
                className={`${styles.quickStat} ${
                  index > 0 ? styles.withBorder : ""
                }`}
              >
                <p className={styles.quickValue}>{value}</p>
                <p className={styles.quickLabel}>{label}</p>
              </div>
            ))}
          </div>
        </div>

        <CaptainNav
          active="captain-dashboard"
          navigate={(path) => navigate(`/${path}`)}
        />
      </div>
    </div>
  );
};

export default CaptainDashboard;