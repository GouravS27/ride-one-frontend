import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Navigation, PhoneCall, MessageSquare } from "lucide-react";

import RouteMap from "../Map/RouteMap";
import axiosApi from "../../api/api";
import { setActiveRide } from "../../redux/slices/captainSlice";
import styles from "./NavigatePickup.module.scss";

const NavigatePickupScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { activeRide: ride, location } = useSelector((state) => state.captain);
  const [trip, setTrip] = useState(null); // captain -> pickup
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const origin = location?.address;
  const pickup = ride?.pickup;

  useEffect(() => {
    if (!origin || !pickup) return;

    axiosApi
      .post("/map/map/get-distance-time", { origin, destination: pickup })
      .then(({ data }) => setTrip(data))
      .catch((err) => console.error("Pickup distance failed:", err));
  }, [origin, pickup]);

  // empty after a page refresh
  if (!ride) return <Navigate to="/captain-dashboard" replace />;

  const km = trip ? `${(trip.distance.value / 1000).toFixed(1)} km` : "--";
  const eta = trip ? `~${Math.round(trip.duration.value / 60)} min` : "--";

  const handleOtp = (e) => {
    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6)); // digits only
    setError("");
  };

  const startRide = async () => {
    try {
      setLoading(true);

      const { data } = await axiosApi.post("/ride/ride/start-ride", {
        rideId: ride._id,
        otp,
      });

      dispatch(setActiveRide(data));
      navigate("/captain-ride-progress");
    } catch (err) {
      setError(err.response?.data?.message || "Could not start the ride");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.map}>
        <RouteMap
          pickup={{
            lat: ride.pickupLat ?? location?.lat ?? 12.9716,
            lng: ride.pickupLng ?? location?.lng ?? 77.5946,
          }}
          destination={{
            lat: ride.destinationLat ?? 12.9352,
            lng: ride.destinationLng ?? 77.6245,
          }}
        />
      </div>

      <div className={styles.topBar}>
        <div className={styles.topCard}>
          <div className={styles.statusDot} />

          <div className={styles.topInfo}>
            <p className={styles.topLabel}>Heading to pickup</p>
            <p className={styles.topDestination}>
              {ride.pickup} · {km} · {eta}
            </p>
          </div>

          <button type="button" className={styles.navigationButton}>
            <Navigation size={16} />
          </button>
        </div>
      </div>

      <div className={styles.bottomSheet}>
        <div className={styles.handleContainer}>
          <div className={styles.handle} />
        </div>

        <div className={styles.content}>
          <div className={styles.rider}>
            <div className={styles.avatar}>👤</div>

            <div className={styles.riderInfo}>
              <p className={styles.riderName}>Rider</p>
              <div>{ride.destination}</div>
            </div>

            <div className={styles.actions}>
              <button type="button" className={styles.actionButton}>
                <PhoneCall size={18} />
              </button>
              <button type="button" className={styles.actionButton}>
                <MessageSquare size={18} />
              </button>
            </div>
          </div>

          <div className={styles.rideInfo}>
            <div className={styles.infoCard}>
              <p className={styles.infoValue}>{km}</p>
              <p className={styles.infoLabel}>to pickup</p>
            </div>

            <div className={styles.infoCard}>
              <p className={styles.infoValue}>{eta}</p>
              <p className={styles.infoLabel}>ETA</p>
            </div>

            <div className={styles.infoCard}>
              <p className={`${styles.infoValue} ${styles.earning}`}>
                ₹{ride.fare}
              </p>
              <p className={styles.infoLabel}>earning</p>
            </div>
          </div>

          {/* OTP slots: one invisible input over 6 boxes */}
          <div className={styles.otpWrapper}>
            {Array.from({ length: 6 }, (_, i) => (
              <span
                key={i}
                className={`${styles.otpSlot} ${
                  i === otp.length ? styles.otpActive : ""
                }`}
              >
                {otp[i]}
              </span>
            ))}

            <input
              className={styles.otpInput}
              value={otp}
              onChange={handleOtp}
              inputMode="numeric"
              autoComplete="one-time-code"
              aria-label="Enter ride OTP"
            />
          </div>

          {error && <p className={styles.otpError}>{error}</p>}

          <button
            type="button"
            className={styles.arrivedButton}
            onClick={startRide}
            disabled={loading || otp.length !== 6}
          >
            {loading ? "Starting..." : "Start Ride"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NavigatePickupScreen;