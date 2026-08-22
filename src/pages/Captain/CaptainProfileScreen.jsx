import {
  Award,
  Camera,
  Car,
  CheckCircle,
  ChevronRight,
  HelpCircle,
  LogOut,
  Settings,
  Shield,
  Star,
} from "lucide-react";

import styles from "./CaptainProfileScreen.module.scss";
import ScreenHeader from "./components/ScreenHeader";
import CaptainNav from "./components/CaptainNav";
import ScreenShell from "./components/ScreenShell";
import Card from "./components/Card";
import Badge from "./components/Badge";
import PrimaryBtn from "./components/PrimaryBtn";

const CaptainProfileScreen = ({ theme, navigate }) => {
  const stats = [
    {
      val: "4.92",
      label: "Rating",
      icon: Star,
      type: "rating",
    },
    {
      val: "3,241",
      label: "Trips",
      icon: Car,
      type: "trips",
    },
    {
      val: "98%",
      label: "Acceptance",
      icon: CheckCircle,
      type: "acceptance",
    },
  ];

  const menuItems = [
    {
      icon: Award,
      label: "Ratings & Reviews",
      id: "captain-ratings",
    },
    {
      icon: Settings,
      label: "Settings",
      id: "settings",
    },
    {
      icon: HelpCircle,
      label: "Help & Support",
      id: "captain-profile",
    },
    {
      icon: Shield,
      label: "Safety Center",
      id: "safety-center",
    },
  ];

  

  return (
    <ScreenShell theme={theme}>
      <ScreenHeader title="My Profile" />

      <div className={styles.container}>

        {/* Profile Hero */}
        <Card className={styles.profileCard}>
          <div className={styles.profileHeader}>

            <div className={styles.avatarWrapper}>
              <div className={styles.avatar}>
                👨
              </div>

              <button className={styles.cameraButton}>
                <Camera size={12} />
              </button>
            </div>

            <div className={styles.profileInfo}>
              <h2>Rahul Sharma</h2>

              <p>+91 98765 43210</p>

              <div className={styles.badges}>
                <Badge color="green">
                  Verified
                </Badge>

                <Badge color="cyan">
                  Pro Driver
                </Badge>
              </div>
            </div>

          </div>

          {/* Stats */}
          <div className={styles.stats}>
            {stats.map(
              ({ val, label, icon: Icon, type }) => (
                <div
                  key={label}
                  className={styles.stat}
                >
                  <Icon
                    size={14}
                    className={`${styles.statIcon} ${styles[type]}`}
                  />

                  <p className={styles.statValue}>
                    {val}
                  </p>

                  <p className={styles.statLabel}>
                    {label}
                  </p>
                </div>
              )
            )}
          </div>
        </Card>

        {/* Vehicle */}
        <Card className={styles.vehicleCard}>
          <p className={styles.sectionTitle}>
            Vehicle
          </p>

          <div className={styles.vehicleContent}>
            <div className={styles.vehicleIcon}>
              <Car size={26} />
            </div>

            <div className={styles.vehicleInfo}>
              <p className={styles.vehicleName}>
                Honda City · Silver
              </p>

              <p className={styles.vehicleDetails}>
                DL 3C AB 2024 · 2022 model
              </p>
            </div>

            <Badge color="green">
              Active
            </Badge>
          </div>
        </Card>

        {/* Menu */}
        <Card className={styles.menuCard}>
          {menuItems.map(
            ({ icon: Icon, label, id }, index) => (
              <button
                key={id}
                onClick={() => navigate(id)}
                className={`${styles.menuItem} ${
                  index > 0 ? styles.menuBorder : ""
                }`}
              >
                <div className={styles.menuIcon}>
                  <Icon size={18} />
                </div>

                <span>
                  {label}
                </span>

                <ChevronRight size={16} />
              </button>
            )
          )}
        </Card>

        {/* Sign Out */}
        <PrimaryBtn
          variant="danger"
          onClick={() => navigate("captain-login")}
        >
          <LogOut size={18} />
          Go Offline & Sign Out
        </PrimaryBtn>

      </div>

      <CaptainNav
        active="captain-profile"
        navigate={navigate}
      />
    </ScreenShell>
  );
};

export default CaptainProfileScreen;