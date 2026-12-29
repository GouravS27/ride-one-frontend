import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ChevronLeft, CheckCircle, Shield } from "lucide-react";

import axiosApi from "../../api/api";
import { setCurrentRide } from "../../redux/slices/rideSlice";
import styles from "./ConfirmRide.module.scss";

const vehicles = {
  motorcycle: { icon: "🏍️", name: "Bike" },
  auto: { icon: "🛺", name: "Auto" },
  car: { icon: "🚗", name: "Car" },
};

const paymentMethods = [
  { id: "wallet", icon: "📱", label: "RideOne Wallet" },
  { id: "cash", icon: "💵", label: "Cash" },
];

const ConfirmRide = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [payment, setPayment] = useState("cash");
  const [loading, setLoading] = useState(false);

  const { pickup, destination, distance, duration, fare, vehicleType } =
    useSelector((state) => state.ride);

  if (!pickup || !destination || !distance || !duration || !fare || !vehicleType) {
    return <Navigate to="/destination-search" replace />;
  }

  const vehicle = vehicles[vehicleType];
  const total = fare[vehicleType];

  const handleConfirm = async () => {
    try {
      setLoading(true);

      const { data } = await axiosApi.post("/ride/ride/create", {
        pickup: pickup.address,
        destination: destination.address,
        vehicleType,
        pickupLat: pickup.lat,
        pickupLng: pickup.lng,
        destinationLat: destination.lat,
        destinationLng: destination.lng,
      });

      dispatch(setCurrentRide(data));
      navigate("/searching-captain");
    } catch (error) {
      console.error("Create ride failed:", error);
      alert("Could not create the ride");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate("/ride-types")}
          aria-label="Go back"
        >
          <ChevronLeft size={20} />
        </button>

        <div>
          <h1>Confirm ride</h1>
        </div>
      </header>

      <main className={styles.content}>
        <div className={styles.card}>
          <div className={styles.route}>
            <div className={styles.routeIndicator}>
              <span className={styles.pickupDot} />
              <span className={styles.routeLine} />
              <span className={styles.dropDot} />
            </div>

            <div className={styles.routeDetails}>
              <div>
                <p className={styles.label}>Pickup</p>
                <p className={styles.value}>{pickup.address}</p>
              </div>

              <div>
                <p className={styles.label}>Drop-off</p>
                <p className={styles.value}>{destination.address}</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.rideType}>
            <span className={styles.rideIcon}>{vehicle.icon}</span>

            <div className={styles.rideInfo}>
              <p>{vehicle.name}</p>
              <span>
                {(distance.value / 1000).toFixed(1)} km · ~
                {Math.round(duration.value / 60)} min trip
              </span>
            </div>

            <button
              type="button"
              className={styles.changeButton}
              onClick={() => navigate("/ride-types")}
            >
              Change
            </button>
          </div>

          <div className={styles.total}>
            <span>Total</span>
            <strong>₹{total}</strong>
          </div>
        </div>

        <div className={styles.card}>
          <p className={styles.sectionTitle}>Payment Method</p>

          <div className={styles.paymentList}>
            {paymentMethods.map(({ id, icon, label }) => (
              <button
                type="button"
                key={id}
                className={`${styles.paymentItem} ${
                  payment === id ? styles.selected : ""
                }`}
                onClick={() => setPayment(id)}
              >
                <span className={styles.paymentIcon}>{icon}</span>
                <span className={styles.paymentLabel}>{label}</span>
                {payment === id && (
                  <CheckCircle size={17} className={styles.checkIcon} />
                )}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className={styles.confirmButton}
          onClick={handleConfirm}
          disabled={loading}
        >
          <Shield size={18} />
          {loading ? "Booking..." : `Confirm Ride — ₹${total}`}
        </button>
      </main>
    </div>
  );
};

export default ConfirmRide;