import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  Users,
  Clock,
  Zap,
} from "lucide-react";

import styles from "./RideTypes.module.scss";

const rides = [
  {
    id: "economy",
    icon: "🚗",
    name: "Economy",
    desc: "Affordable, comfortable",
    seats: 4,
    eta: "4 min",
    price: "₹149",
    priceRange: "₹120–180",
  },
  {
    id: "comfort",
    icon: "🚙",
    name: "Comfort",
    desc: "Premium sedans, more space",
    seats: 4,
    eta: "6 min",
    price: "₹229",
    priceRange: "₹200–260",
    popular: true,
  },
  {
    id: "premium",
    icon: "🏎️",
    name: "Premium",
    desc: "Luxury vehicles, top-rated drivers",
    seats: 4,
    eta: "9 min",
    price: "₹399",
    priceRange: "₹360–450",
  },
  {
    id: "xl",
    icon: "🚐",
    name: "XL",
    desc: "SUVs for groups & extra luggage",
    seats: 6,
    eta: "8 min",
    price: "₹299",
    priceRange: "₹270–340",
  },
];

const RideTypes = () => {
  const navigate = useNavigate();

  const [selected, setSelected] = useState("economy");

  const selectedRide = rides.find(
    (ride) => ride.id === selected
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
            navigate("/route-preview")
          }
          aria-label="Go back"
        >
          <ChevronLeft size={20} />
        </button>

        <div className={styles.headerContent}>
          <h1>Choose your ride</h1>

          <p>
            3.4 km · India Gate, New Delhi
          </p>
        </div>
      </header>

      {/* =====================================
          RIDE OPTIONS
      ====================================== */}
      <main className={styles.content}>
        <div className={styles.rideList}>
          {rides.map((ride) => {
            const isSelected =
              selected === ride.id;

            return (
              <button
                type="button"
                key={ride.id}
                onClick={() =>
                  setSelected(ride.id)
                }
                className={`${styles.rideCard} ${
                  isSelected
                    ? styles.selected
                    : ""
                }`}
              >
                {/* Vehicle Icon */}
                <div className={styles.vehicleIcon}>
                  {ride.icon}
                </div>

                {/* Information */}
                <div className={styles.rideInfo}>
                  <div
                    className={
                      styles.rideTitle
                    }
                  >
                    <p>{ride.name}</p>

                    {ride.popular && (
                      <span
                        className={
                          styles.popularBadge
                        }
                      >
                        Popular
                      </span>
                    )}
                  </div>

                  <p
                    className={
                      styles.description
                    }
                  >
                    {ride.desc}
                  </p>

                  <div
                    className={
                      styles.rideMeta
                    }
                  >
                    <span>
                      <Users size={11} />
                      {ride.seats}
                    </span>

                    <span>
                      <Clock size={11} />
                      {ride.eta}
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div className={styles.price}>
                  <strong
                    className={
                      isSelected
                        ? styles.selectedPrice
                        : ""
                    }
                  >
                    {ride.price}
                  </strong>

                  <span>
                    {ride.priceRange}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* =====================================
            SURGE PRICING
        ====================================== */}
        <div className={styles.surgeCard}>
          <div className={styles.surgeIcon}>
            <Zap size={18} />
          </div>

          <div className={styles.surgeContent}>
            <p>Surge pricing active</p>

            <span>
              1.2× due to high demand in your
              area
            </span>
          </div>
        </div>

        {/* =====================================
            CONFIRM
        ====================================== */}
        <button
          type="button"
          className={styles.confirmButton}
          onClick={() =>
            navigate("/confirm-ride")
          }
        >
          Confirm {selectedRide?.name} ·{" "}
          {selectedRide?.price}
        </button>
      </main>
    </div>
  );
};

export default RideTypes;