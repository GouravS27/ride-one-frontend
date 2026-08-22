import {
  Home,
  DollarSign,
  Clock,
  User,
} from "lucide-react";

import styles from "./CaptainNav.module.scss";

const CaptainNav = ({ active, navigate }) => {
  const items = [
    {
      id: "captain-dashboard",
      label: "Dashboard",
      icon: Home,
    },
    {
      id: "captain-earnings",
      label: "Earnings",
      icon: DollarSign,
    },
    {
      id: "captain-history",
      label: "Trips",
      icon: Clock,
    },
    {
      id: "captain-profile",
      label: "Profile",
      icon: User,
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.nav}>
        {items.map(
          ({ id, label, icon: Icon }) => {
            const isActive = active === id;

            return (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className={`${styles.item} ${
                  isActive
                    ? styles.active
                    : ""
                }`}
              >
                <Icon
                  size={22}
                  strokeWidth={
                    isActive ? 2.5 : 1.8
                  }
                />

                <span>{label}</span>

                {isActive && (
                  <div
                    className={
                      styles.activeDot
                    }
                  />
                )}
              </button>
            );
          }
        )}
      </div>
    </div>
  );
};

export default CaptainNav;