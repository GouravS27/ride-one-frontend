import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

import styles from "./Notifications.module.scss";

const initialNotifications = [
  {
    icon: "🚗",
    title: "Ride completed!",
    body: "Your trip to India Gate is done. Rate Rahul.",
    time: "2 min ago",
    unread: true,
  },
  {
    icon: "💰",
    title: "₹100 credited",
    body: "Referral bonus added to your wallet.",
    time: "1 hr ago",
    unread: true,
  },
  {
    icon: "⭐",
    title: "Rate your last ride",
    body: "How was your ride with Rahul Sharma?",
    time: "3 hr ago",
    unread: false,
  },
  {
    icon: "🎁",
    title: "Promo code: RIDE50",
    body: "Get ₹50 off your next 3 rides!",
    time: "Yesterday",
    unread: false,
  },
  {
    icon: "🔒",
    title: "New login detected",
    body: "Signed in from iPhone 15 Pro — Delhi",
    time: "Aug 11",
    unread: false,
  },
];

const Notifications = () => {
  const navigate = useNavigate();

  const [notifications, setNotifications] =
    useState(initialNotifications);

  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  };

  return (
    <div className={styles.container}>
      {/* =====================================
          HEADER
      ====================================== */}
      <header className={styles.header}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate("/profile")}
        >
          <ChevronLeft size={20} />
        </button>

        <h1>Notifications</h1>

        <button
          type="button"
          className={styles.markReadButton}
          onClick={markAllRead}
        >
          Mark all read
        </button>
      </header>

      {/* =====================================
          NOTIFICATIONS
      ====================================== */}
      <main className={styles.content}>
        {notifications.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              🔔
            </div>

            <h2>No notifications</h2>

            <p>
              You're all caught up!
            </p>
          </div>
        ) : (
          <div className={styles.notificationList}>
            {notifications.map(
              (notification, index) => (
                <div
                  key={`${notification.title}-${index}`}
                  className={`${styles.notification} ${
                    notification.unread
                      ? styles.unread
                      : ""
                  }`}
                >
                  {/* Icon */}
                  <div className={styles.icon}>
                    {notification.icon}
                  </div>

                  {/* Content */}
                  <div className={styles.notificationContent}>
                    <div className={styles.titleRow}>
                      <p>
                        {notification.title}
                      </p>

                      {notification.unread && (
                        <span
                          className={
                            styles.unreadDot
                          }
                        />
                      )}
                    </div>

                    <p className={styles.body}>
                      {notification.body}
                    </p>

                    <span className={styles.time}>
                      {notification.time}
                    </span>
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Notifications;