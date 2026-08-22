import {
  Car,
  TrendingUp,
} from "lucide-react";

import styles from "./EarningsDashboard.module.scss";

import ScreenHeader from "./components/ScreenHeader";
import CaptainNav from "./components/CaptainNav";

const EarningsDashboardScreen = ({ navigate }) => {
  const days = ["M", "T", "W", "T", "F", "S", "S"];

  const earnings = [
    1200,
    1840,
    980,
    2200,
    1650,
    2800,
    1440,
  ];

  const max = Math.max(...earnings);

  const stats = [
    {
      label: "Trips",
      value: "12",
      type: "indigo",
    },
    {
      label: "Hours",
      value: "6.5",
      type: "cyan",
    },
    {
      label: "Earnings",
      value: "₹1,840",
      type: "green",
    },
  ];

  const trips = [
    {
      from: "Connaught Place",
      to: "India Gate",
      time: "2:30 PM",
      earning: "₹229",
    },
    {
      from: "Lajpat Nagar",
      to: "Saket Mall",
      time: "11:15 AM",
      earning: "₹149",
    },
    {
      from: "IGI Airport",
      to: "Hauz Khas",
      time: "8:45 AM",
      earning: "₹599",
    },
    {
      from: "Noida Sector 18",
      to: "CP",
      time: "7:20 AM",
      earning: "₹399",
    },
  ];

  return (
    <div className={styles.container}>

      {/* Header */}
      <div className={styles.header}>
        <ScreenHeader title="Earnings" />
      </div>

      {/* Content */}
      <div className={styles.content}>

        {/* Main earning card */}
        <div className={styles.earningsCard}>

          <p className={styles.earningsLabel}>
            This Week
          </p>

          <p className={styles.totalEarnings}>
            ₹12,110
          </p>

          <div className={styles.growth}>
            <TrendingUp size={14} />

            <span>
              +18% vs last week
            </span>
          </div>

          {/* Bar chart */}
          <div className={styles.chart}>

            {earnings.map((value, index) => (
              <div
                key={index}
                className={styles.chartBarWrapper}
              >
                <div
                  className={styles.chartBar}
                  style={{
                    height: `${(value / max) * 48}px`,
                  }}
                />

                <span className={styles.chartDay}>
                  {days[index]}
                </span>
              </div>
            ))}

          </div>
        </div>

        {/* Today */}
        <div className={styles.card}>

          <p className={styles.sectionTitle}>
            Today
          </p>

          <div className={styles.stats}>

            {stats.map((stat) => (
              <div
                key={stat.label}
                className={`${styles.stat} ${
                  stat.type === "indigo"
                    ? styles.statIndigo
                    : stat.type === "cyan"
                    ? styles.statCyan
                    : styles.statGreen
                }`}
              >
                <p className={styles.statValue}>
                  {stat.value}
                </p>

                <p className={styles.statLabel}>
                  {stat.label}
                </p>
              </div>
            ))}

          </div>
        </div>

        {/* Recent Trips */}
        <div className={styles.tripsSection}>

          <p className={styles.sectionTitle}>
            Recent Trips
          </p>

          <div
            className={`${styles.card} ${styles.tripsCard}`}
          >

            {trips.map((trip, index) => (
              <div
                key={index}
                className={styles.trip}
              >

                <div className={styles.tripIcon}>
                  <Car size={16} />
                </div>

                <div className={styles.tripInfo}>
                  <p className={styles.tripRoute}>
                    {trip.from} → {trip.to}
                  </p>

                  <p className={styles.tripTime}>
                    {trip.time}
                  </p>
                </div>

                <p className={styles.tripEarning}>
                  {trip.earning}
                </p>

              </div>
            ))}

          </div>
        </div>

      </div>

      {/* Captain navigation */}
      <CaptainNav
        active="captain-earnings"
        navigate={navigate}
      />

    </div>
  );
};

export default EarningsDashboardScreen;