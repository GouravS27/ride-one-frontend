import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ChevronLeft } from "lucide-react";

import { setVehicleType } from "../../redux/slices/rideSlice";
import styles from "./RideTypes.module.scss";

const vehicles = [
  { id: "motorcycle", icon: "🏍️", name: "Bike" },
  { id: "auto", icon: "🛺", name: "Auto" },
  { id: "car", icon: "🚗", name: "Car" },
];

const RideTypes = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { destination, distance, fare, vehicleType } = useSelector(
    (state) => state.ride,
  );

  // keep the earlier choice if the user comes back to change it
  const [selected, setSelected] = useState(
    () => vehicles.find((v) => v.id === vehicleType) ?? vehicles[0],
  );

  if (!destination || !distance || !fare) {
    return <Navigate to="/destination-search" replace />;
  }

  const handleConfirm = () => {
    dispatch(setVehicleType(selected.id));
    navigate("/confirm-ride");
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate("/route-preview")}
          aria-label="Go back"
        >
          <ChevronLeft size={20} />
        </button>

        <div className={styles.headerContent}>
          <h1>Choose your ride</h1>
          <p>
            {(distance.value / 1000).toFixed(1)} km · {destination.address}
          </p>
        </div>
      </header>

      <main className={styles.content}>
        <div className={styles.rideList}>
          {vehicles.map((vehicle) => {
            const isSelected = selected.id === vehicle.id;

            return (
              <button
                type="button"
                key={vehicle.id}
                onClick={() => setSelected(vehicle)}
                className={`${styles.rideCard} ${
                  isSelected ? styles.selected : ""
                }`}
              >
                <div className={styles.vehicleIcon}>{vehicle.icon}</div>

                <div className={styles.rideInfo}>
                  <div className={styles.rideTitle}>
                    <p>{vehicle.name}</p>
                  </div>
                </div>

                <div className={styles.price}>
                  <strong className={isSelected ? styles.selectedPrice : ""}>
                    ₹{fare[vehicle.id]}
                  </strong>
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className={styles.confirmButton}
          onClick={handleConfirm}
        >
          Confirm {selected.name} · ₹{fare[selected.id]}
        </button>
      </main>
    </div>
  );
};

export default RideTypes;