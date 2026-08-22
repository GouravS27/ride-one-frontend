import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Moon,
  Bell,
  Navigation,
  Globe,
  Lock,
  Shield,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";

import {useTheme} from "../../context/useTheme";
import styles from "./Setting.module.scss";

const Toggle = ({ value, onChange }) => {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className={`${styles.toggle} ${
        value ? styles.toggleActive : ""
      }`}
      aria-label="Toggle setting"
      aria-pressed={value}
    >
      <span
        className={`${styles.toggleKnob} ${
          value ? styles.toggleKnobActive : ""
        }`}
      />
    </button>
  );
};

const Settings = () => {
  const navigate = useNavigate();

  // Global theme
  const { theme, toggleTheme } = useTheme();

  // Other settings remain local for now
  const [notifications, setNotifications] = useState(true);
  const [locationAlways, setLocationAlways] = useState(false);

  const preferences = [
    {
      label: "Dark Mode",
      icon: Moon,
      value: theme === "dark",
      onChange: toggleTheme,
    },
    {
      label: "Push Notifications",
      icon: Bell,
      value: notifications,
      onChange: setNotifications,
    },
    {
      label: "Location Always On",
      icon: Navigation,
      value: locationAlways,
      onChange: setLocationAlways,
    },
  ];

  const accountItems = [
    {
      icon: Globe,
      label: "Language",
      value: "English",
    },
    {
      icon: Lock,
      label: "Change Password",
      value: "",
    },
    {
      icon: Shield,
      label: "Two-Factor Auth",
      value: "Enabled",
    },
  ];

  return (
    <div className={styles.container}>
      {/* HEADER */}
      <header className={styles.header}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate("/profile")}
          aria-label="Go back"
        >
          <ChevronLeft size={20} />
        </button>

        <h1>Settings</h1>

        <div className={styles.headerSpacer} />
      </header>

      <main className={styles.content}>
        {/* PREFERENCES */}
        <section className={styles.card}>
          <p className={styles.sectionTitle}>
            Preferences
          </p>

          {preferences.map(
            (
              {
                label,
                icon: Icon,
                value,
                onChange,
              },
              index
            ) => (
              <div
                key={label}
                className={`${styles.settingRow} ${
                  index > 0
                    ? styles.rowBorder
                    : ""
                }`}
              >
                <Icon
                  size={18}
                  className={styles.settingIcon}
                />

                <span className={styles.settingLabel}>
                  {label}
                </span>

                <Toggle
                  value={value}
                  onChange={onChange}
                />
              </div>
            )
          )}
        </section>

        {/* ACCOUNT */}
        <section className={styles.card}>
          <p className={styles.sectionTitle}>
            Account
          </p>

          {accountItems.map(
            (
              {
                icon: Icon,
                label,
                value,
              },
              index
            ) => (
              <button
                key={label}
                type="button"
                className={`${styles.accountRow} ${
                  index > 0
                    ? styles.rowBorder
                    : ""
                }`}
              >
                <Icon
                  size={18}
                  className={styles.settingIcon}
                />

                <span className={styles.settingLabel}>
                  {label}
                </span>

                {value && (
                  <span className={styles.accountValue}>
                    {value}
                  </span>
                )}

                <ChevronRight
                  size={16}
                  className={styles.chevron}
                />
              </button>
            )
          )}
        </section>

        {/* DANGER ZONE */}
        <section
          className={`${styles.card} ${styles.dangerCard}`}
        >
          <p className={styles.sectionTitle}>
            Danger Zone
          </p>

          <button
            type="button"
            className={styles.deleteButton}
          >
            <AlertTriangle size={16} />
            Delete Account
          </button>
        </section>
      </main>
    </div>
  );
};

export default Settings;