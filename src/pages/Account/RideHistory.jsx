import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  Star,
  ArrowRight,
} from "lucide-react";

import styles from "./RideHistory.module.scss";

const rides = [
  {
    id: 1,
    date: "Today, 2:30 PM",
    from: "Connaught Place",
    to: "India Gate",
    fare: "₹229",
    status: "completed",
    rating: 5,
  },
  {
    id: 2,
    date: "Yesterday, 6:15 PM",
    from: "Lajpat Nagar",
    to: "South Extension",
    fare: "₹149",
    status: "completed",
    rating: 4,
  },
  {
    id: 3,
    date: "Aug 11, 9:00 AM",
    from: "Noida Sector 18",
    to: "Connaught Place",
    fare: "₹399",
    status: "completed",
    rating: 5,
  },
  {
    id: 4,
    date: "Aug 9, 11:30 AM",
    from: "IGI Airport",
    to: "Hauz Khas",
    fare: "₹599",
    status: "cancelled",
    rating: 0,
  },
  {
    id: 5,
    date: "Aug 8, 5:45 PM",
    from: "Lajpat Nagar",
    to: "Saket Mall",
    fare: "₹119",
    status: "completed",
    rating: 5,
  },
];

const tabs = [
  {
    id: "completed",
    label: "Completed",
  },
  {
    id: "cancelled",
    label: "Cancelled",
  },
  {
    id: "all",
    label: "All",
  },
];

const RideHistory = () => {
  const navigate = useNavigate();

  const [tab, setTab] =
    useState("completed");

  const filteredRides =
    tab === "all"
      ? rides
      : rides.filter(
          (ride) => ride.status === tab
        );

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
            navigate("/rider-home")
          }
        >
          <ChevronLeft size={20} />
        </button>

        <h1>My Rides</h1>
      </header>

      {/* =====================================
          CONTENT
      ====================================== */}
      <main className={styles.content}>
        {/* =================================
            TABS
        ================================== */}
        <div className={styles.tabs}>
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                setTab(item.id)
              }
              className={
                tab === item.id
                  ? styles.activeTab
                  : ""
              }
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* =================================
            RIDES
        ================================== */}
        <div className={styles.rideList}>
          {filteredRides.length > 0 ? (
            filteredRides.map((ride) => (
              <button
                key={ride.id}
                type="button"
                className={styles.rideCard}
                onClick={() =>
                  navigate(
                    "/ride-detail"
                  )
                }
              >
                {/* Top */}
                <div className={styles.cardTop}>
                  <div
                    className={
                      styles.routeSection
                    }
                  >
                    <p
                      className={
                        styles.date
                      }
                    >
                      {ride.date}
                    </p>

                    <div
                      className={
                        styles.route
                      }
                    >
                      <div
                        className={
                          styles.routeIndicator
                        }
                      >
                        <span
                          className={
                            styles.pickupDot
                          }
                        />

                        <span
                          className={
                            styles.routeLine
                          }
                        />

                        <span
                          className={
                            styles.dropDot
                          }
                        />
                      </div>

                      <div
                        className={
                          styles.locations
                        }
                      >
                        <p>{ride.from}</p>
                        <p>{ride.to}</p>
                      </div>
                    </div>
                  </div>

                  {/* Fare */}
                  <div
                    className={
                      styles.fareSection
                    }
                  >
                    <strong>
                      {ride.fare}
                    </strong>

                    <span
                      className={
                        ride.status ===
                        "completed"
                          ? styles.completed
                          : styles.cancelled
                      }
                    >
                      {ride.status}
                    </span>
                  </div>
                </div>

                {/* Bottom */}
                {ride.rating > 0 && (
                  <div
                    className={
                      styles.cardBottom
                    }
                  >
                    <div
                      className={
                        styles.rating
                      }
                    >
                      {[
                        1, 2, 3, 4, 5,
                      ].map((star) => (
                        <Star
                          key={star}
                          size={12}
                          fill={
                            star <=
                            ride.rating
                              ? "#F59E0B"
                              : "none"
                          }
                          className={
                            star <=
                            ride.rating
                              ? styles.starActive
                              : styles.starInactive
                          }
                        />
                      ))}
                    </div>

                    <span
                      className={
                        styles.rebook
                      }
                    >
                      Rebook
                      <ArrowRight
                        size={13}
                      />
                    </span>
                  </div>
                )}
              </button>
            ))
          ) : (
            <div
              className={
                styles.emptyState
              }
            >
              <p>No rides found</p>

              <span>
                Your {tab} rides will
                appear here.
              </span>
            </div>
          )}
        </div>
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
          className={styles.activeNav}
        >
          Rides
        </button>

        <button
          type="button"
          onClick={() =>
            navigate("/profile")
          }
        >
          Profile
        </button>
      </nav>
    </div>
  );
};

export default RideHistory;