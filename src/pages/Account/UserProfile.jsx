import { useNavigate } from "react-router-dom";
import {
  Bookmark,
  CreditCard,
  Wallet,
  Bell,
  Shield,
  HelpCircle,
  Settings,
  Edit,
  Star,
  ChevronRight,
  LogOut,
} from "lucide-react";

import styles from "./Userprofile.module.scss";

const UserProfile = () => {
  const navigate = useNavigate();

  const menuItems = [
    {
      icon: Bookmark,
      label: "Saved Places",
      path: "/saved-places",
    },
    {
      icon: CreditCard,
      label: "Payment Methods",
      path: "/payment-methods",
    },
    {
      icon: Wallet,
      label: "My Wallet",
      path: "/wallet",
    },
    {
      icon: Bell,
      label: "Notifications",
      path: "/notifications",
    },
    {
      icon: Shield,
      label: "Safety Center",
      path: "/safety-center",
    },
    {
      icon: HelpCircle,
      label: "Help & Support",
      path: "/help-support",
    },
    {
      icon: Settings,
      label: "Settings",
      path: "/settings",
    },
  ];

  return (
    <div className={styles.container}>
      {/* =====================================
          HEADER
      ====================================== */}
      <header className={styles.header}>
        <h1>Profile</h1>

        <button
          type="button"
          onClick={() =>
            navigate("/settings")
          }
          className={styles.settingsButton}
        >
          <Settings size={18} />
        </button>
      </header>

      {/* =====================================
          CONTENT
      ====================================== */}
      <main className={styles.content}>
        {/* =================================
            PROFILE CARD
        ================================== */}
        <section className={styles.profileCard}>
          <div className={styles.profileTop}>
            <div className={styles.avatarWrapper}>
              <div className={styles.avatar}>
                👤
              </div>

              <div
                className={
                  styles.onlineIndicator
                }
              />
            </div>

            <div className={styles.userInfo}>
              <h2>Alex Johnson</h2>

              <p>alex@example.com</p>

              <p>
                +91 98765 43210
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/complete-profile"
                )
              }
              className={
                styles.editButton
              }
            >
              <Edit size={15} />
            </button>
          </div>

          {/* Stats */}
          <div className={styles.stats}>
            <div className={styles.stat}>
              <strong>47</strong>
              <span>Rides</span>
            </div>

            <div
              className={styles.statDivider}
            />

            <div className={styles.stat}>
              <div
                className={styles.rating}
              >
                <strong>4.9</strong>

                <Star
                  size={14}
                  fill="#F59E0B"
                  className={
                    styles.ratingStar
                  }
                />
              </div>

              <span>Rating</span>
            </div>

            <div
              className={styles.statDivider}
            />

            <div className={styles.stat}>
              <strong
                className={
                  styles.walletAmount
                }
              >
                ₹850
              </strong>

              <span>Wallet</span>
            </div>
          </div>
        </section>

        {/* =================================
            MENU
        ================================== */}
        <section className={styles.menu}>
          {menuItems.map(
            (
              {
                icon: Icon,
                label,
                path,
              },
              index
            ) => (
              <button
                key={path}
                type="button"
                onClick={() =>
                  navigate(path)
                }
                className={`${styles.menuItem} ${
                  index > 0
                    ? styles.menuBorder
                    : ""
                }`}
              >
                <div
                  className={
                    styles.menuIcon
                  }
                >
                  <Icon size={18} />
                </div>

                <span
                  className={
                    styles.menuLabel
                  }
                >
                  {label}
                </span>

                <ChevronRight
                  size={16}
                  className={
                    styles.chevron
                  }
                />
              </button>
            )
          )}
        </section>

        {/* =================================
            SIGN OUT
        ================================== */}
        <button
          type="button"
          className={styles.signOut}
          onClick={() =>
            navigate("/login")
          }
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </main>

      {/* =====================================
          BOTTOM NAV
      ====================================== */}
      <nav className={styles.bottomNav}>
        <button
          type="button"
          onClick={() =>
            navigate("/rider-home")
          }
        >
          Home
        </button>

        <button
          type="button"
          onClick={() =>
            navigate("/ride-history")
          }
        >
          Rides
        </button>

        <button
          type="button"
          className={styles.activeNav}
        >
          Profile
        </button>
      </nav>
    </div>
  );
};

export default UserProfile;