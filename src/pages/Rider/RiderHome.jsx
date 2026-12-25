import { useNavigate } from "react-router-dom";
import {
  User,
  Bell,
  ChevronDown,
  ChevronRight,
  Plus,
  Navigation,
  Search,
} from "lucide-react";

import CityMap from "../Auth/components/CityMap/CityMap";
import styles from "./RiderHome.module.scss";
import { useTheme } from "../../context/useTheme";

const RiderHome = () => {
  const navigate = useNavigate();
  const {theme} = useTheme();

  // const quickDests = [
  //   {
  //     icon: "🏠",
  //     label: "Home",
  //     sub: "4.2 km away",
  //     time: "12 min",
  //   },
  //   {
  //     icon: "💼",
  //     label: "Work",
  //     sub: "8.7 km away",
  //     time: "22 min",
  //   },
  //   {
  //     icon: "🍽️",
  //     label: "Barbeque",
  //     sub: "2.1 km away",
  //     time: "7 min",
  //   },
  // ];

  return (
    <div className={styles.container}>
      {/* =====================================
          FULL SCREEN MAP
      ====================================== */}
      <div className={styles.map}>
        <CityMap
          theme={theme}
          variant="home"
        />
      </div>

      {/* =====================================
          TOP CONTROLS
      ====================================== */}
      <div className={styles.topControls}>
        {/* Profile */}
        <button
          type="button"
          className={styles.controlButton}
          onClick={() => navigate("/profile")}
        >
          <div className={styles.profileIcon}>
            <User size={16} />
          </div>
        </button>

        {/* Location */}
        <button
          type="button"
          className={styles.locationButton}
        >
          <span className={styles.locationDot} />

          <span>Connaught Place</span>

          <ChevronDown size={14} />
        </button>

        {/* Notifications */}
        <button
          type="button"
          className={`${styles.controlButton} ${styles.notificationButton}`}
          onClick={() =>
            navigate("/notifications")
          }
        >
          <Bell size={20} />

          <span className={styles.notificationDot} />
        </button>
      </div>

      {/* =====================================
          MAP CONTROLS
      ====================================== */}
      <div className={styles.mapControls}>
        <button type="button">
          <Plus size={20} />
        </button>

        <button type="button">
          <span className={styles.minus}>
            −
          </span>
        </button>

        <button type="button">
          <Navigation size={18} />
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
          {/* Search */}
          <button
            type="button"
            className={styles.searchBar}
            onClick={() =>
              navigate("/destination-search")
            }
          >
            <Search size={18} />

            <span>
              Where are you going?
            </span>

            <div className={styles.searchArrow}>
              <ChevronRight size={14} />
            </div>
          </button>

          {/* Quick Select */}
          {/* <div className={styles.quickSection}>
            <p className={styles.sectionTitle}>
              Quick Select
            </p>

            <div className={styles.destinations}>
              {quickDests.map(
                ({
                  icon,
                  label,
                  sub,
                  time,
                }) => (
                  <button
                    type="button"
                    key={label}
                    className={styles.destination}
                    onClick={() =>
                      navigate(
                        "/route-preview"
                      )
                    }
                  >
                    <div
                      className={
                        styles.destinationIcon
                      }
                    >
                      {icon}
                    </div>

                    <div
                      className={
                        styles.destinationInfo
                      }
                    >
                      <p>{label}</p>
                      <span>{sub}</span>
                    </div>

                    <div
                      className={
                        styles.destinationTime
                      }
                    >
                      {time}
                    </div>
                  </button>
                )
              )}
            </div>
          </div> */}
        </div>

        {/* Bottom Navigation */}
        {/* <div className={styles.bottomNav}>
          <button
            type="button"
            className={styles.activeNav}
          >
            <Navigation size={20} />
            <span>Home</span>
          </button>

          <button
            type="button"
            onClick={() =>
              navigate("/activity")
            }
          >
            <span className={styles.navIcon}>
              ◷
            </span>
            <span>Activity</span>
          </button>

          <button
            type="button"
            onClick={() =>
              navigate("/wallet")
            }
          >
            <span className={styles.navIcon}>
              ◷
            </span>
            <span>Wallet</span>
          </button>

          <button
            type="button"
            onClick={() =>
              navigate("/profile")
            }
          >
            <User size={20} />
            <span>Profile</span>
          </button> 
        </div>*/}
      </div>
    </div>
  );
};

export default RiderHome;