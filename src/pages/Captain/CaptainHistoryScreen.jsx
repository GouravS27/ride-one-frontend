import { Car } from "lucide-react";

import ScreenShell from "./components/ScreenShell";
import ScreenHeader from "./components/ScreenHeader";
import CaptainNav from "./components/CaptainNav";
import Card from "./components/Card";
import Badge from "./components/Badge";

import styles from "./CaptainHistoryScreen.module.scss";

const CaptainHistoryScreen = ({ theme, navigate }) => {
  const trips = [
    {
      from: "Connaught Place",
      to: "India Gate",
      date: "Today 2:30 PM",
      earn: "₹229",
      dist: "3.4 km",
    },
    {
      from: "Lajpat Nagar",
      to: "South Extension",
      date: "Today 11:15 AM",
      earn: "₹149",
      dist: "2.2 km",
    },
    {
      from: "IGI Airport",
      to: "Hauz Khas",
      date: "Yesterday 8:45 AM",
      earn: "₹599",
      dist: "22 km",
    },
    {
      from: "Noida Sector 18",
      to: "Connaught Place",
      date: "Aug 11",
      earn: "₹399",
      dist: "18 km",
    },
    {
      from: "Saket",
      to: "Rohini East",
      date: "Aug 10",
      earn: "₹499",
      dist: "28 km",
    },
  ];

  return (
    <ScreenShell theme={theme}>
      <ScreenHeader title="Trip History" />

      <div className={styles.container}>
        {trips.map((trip, index) => (
          <Card
            key={`${trip.from}-${trip.to}-${index}`}
            className={styles.tripCard}
          >
            {/* Icon */}
            <div className={styles.tripIcon}>
              <Car size={18} />
            </div>

            {/* Trip information */}
            <div className={styles.tripInfo}>
              <p className={styles.route}>
                {trip.from} → {trip.to}
              </p>

              <p className={styles.details}>
                {trip.date} · {trip.dist}
              </p>
            </div>

            {/* Earnings */}
            <div className={styles.earnings}>
              <p className={styles.amount}>
                {trip.earn}
              </p>

              <Badge color="green">
                Done
              </Badge>
            </div>
          </Card>
        ))}
      </div>

      <CaptainNav
        active="captain-history"
        navigate={navigate}
      />
    </ScreenShell>
  );
};

export default CaptainHistoryScreen;