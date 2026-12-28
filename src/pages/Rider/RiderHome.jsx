import { useNavigate } from "react-router-dom";
import {
  User,
  Bell,
  ChevronRight,
  Plus,
  Navigation,
  Search,
} from "lucide-react";

import CityMap from "../Auth/components/CityMap/CityMap";
import styles from "./RiderHome.module.scss";
import { useTheme } from "../../context/useTheme";
import taxiIcon from "../../assets/taxi.svg";

const RiderHome = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  return (
    <div className={styles.container}>
      <div className={styles.map}>
        <CityMap theme={theme} variant="home" />
      </div>

      <div className={styles.topControls}>
        <button
          type="button"
          className={styles.controlButton}
          onClick={() => navigate("/profile")}
        >
          <div className={styles.profileIcon}>
            <User size={22} />
          </div>
        </button>

        <button type="button" className={styles.locationButton}>
          <img src={taxiIcon} alt="" className={styles.locationIcon} />
          <span>Welcome to RideOne</span>
        </button>

        <button
          type="button"
          className={`${styles.controlButton} ${styles.notificationButton}`}
          onClick={() => navigate("/notifications")}
        >
          <Bell size={22} />

          <span className={styles.notificationDot} />
        </button>
      </div>

      <div className={styles.mapControls}>
        <button type="button">
          <Plus size={20} />
        </button>

        <button type="button">
          <span className={styles.minus}>−</span>
        </button>

        <button type="button">
          <Navigation size={18} />
        </button>
      </div>


      <div className={styles.bottomSheet}>
        <div className={styles.handleWrapper}>
          <div className={styles.handle} />
        </div>

        <div className={styles.sheetContent}>
          <button
            type="button"
            className={styles.searchBar}
            onClick={() => navigate("/destination-search")}
          >
            <Search size={22} />

            <span className={styles.searchText}>Where are you going?</span>

            <div className={styles.searchArrow}>
              <ChevronRight size={22} />
            </div>
          </button>
        </div>
        <div className={styles.taglineWrapper}>
          <span className={styles.tagline}>Safe rides, every time.</span>
        </div>
      </div>
    </div>
  );
};

export default RiderHome;
