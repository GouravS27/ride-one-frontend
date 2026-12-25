import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  User,
  Phone,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Car,
  Palette,
  MapPin,
  Check,
} from "lucide-react";

import styles from "./CaptainRegister.module.scss";
import axiosApi from "../../api/api";

const CaptainRegister = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [vehicleType, setVehicleType] = useState("car");
  const [vehicleModel, setVehicleModel] = useState("");
  const [vehicleColor, setVehicleColor] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [city, setCity] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async () => {
    setError("");

    // Validate required fields
    if (
      !name.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !password ||
      !vehicleType ||
      !vehicleModel.trim() ||
      !vehicleColor.trim() ||
      !registrationNumber.trim() ||
      !city.trim()
    ) {
      setError("Please fill in all fields");
      return;
    }

    // Validate password
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    // Validate terms
    if (!agreed) {
      setError("Please accept the Terms of Service");
      return;
    }

    try {
      setLoading(true);

      const response = await axiosApi.post("/captain/auth/register", {
        fullName: name.trim(),
        phoneNumber: phone.trim(),
        email: email.trim().toLowerCase(),
        password,

        vehicle: {
          type: vehicleType,
          model: vehicleModel.trim(),
          color: vehicleColor.trim(),
          registrationNumber: registrationNumber.trim().toUpperCase(),

          city: {
            type: city.trim(),
          },
        },
      });

      console.log("Captain registration successful:", response.data);

      // Registration successful
      navigate("/captain-login");
    } catch (error) {
      console.error("Captain registration failed:", error);

      if (error.response) {
        const responseData = error.response.data;

        setError(
          typeof responseData === "string"
            ? responseData
            : responseData?.message || "Registration failed",
        );
      } else if (error.request) {
        setError("Unable to connect to server");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* ================================ */}
      {/* HEADER */}
      {/* ================================ */}

      <div className={styles.header}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate("/")}
          aria-label="Go back"
        >
          <ChevronLeft size={20} />
        </button>
      </div>

      {/* ================================ */}
      {/* FORM SECTION */}
      {/* ================================ */}

      <div className={styles.formSection}>
        <div className={styles.heading}>
          <h1>Become a captain</h1>

          <p>Start earning by driving with us</p>
        </div>

        <div className={styles.form}>
          {/* Full Name */}
          <div className={styles.inputGroup}>
            <label htmlFor="name">Full Name</label>

            <div className={styles.inputWrapper}>
              <User size={17} />

              <input
                id="name"
                type="text"
                placeholder="Alex Johnson"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          {/* Phone */}
          <div className={styles.inputGroup}>
            <label htmlFor="phone">Phone Number</label>

            <div className={styles.inputWrapper}>
              <Phone size={17} />

              <input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          {/* Email */}
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email</label>

            <div className={styles.inputWrapper}>
              <Mail size={17} />

              <input
                id="email"
                type="email"
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Password */}
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>

            <div className={styles.inputWrapper}>
              <Lock size={17} />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className={styles.passwordToggle}
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {/* ================================ */}
          {/* VEHICLE DETAILS */}
          {/* ================================ */}

          <div className={styles.sectionTitle}>
            <h2>Vehicle Details</h2>
          </div>

          {/* Vehicle Type */}
          <div className={styles.inputGroup}>
            <label htmlFor="vehicleType">Vehicle Type</label>

            <div className={styles.inputWrapper}>
              <Car size={17} />

              <select
                id="vehicleType"
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
              >
                <option value="car">Car</option>
                <option value="bike">Bike</option>
                <option value="auto">Auto</option>
              </select>
            </div>
          </div>

          {/* Vehicle Model */}
          <div className={styles.inputGroup}>
            <label htmlFor="vehicleModel">Vehicle Model</label>

            <div className={styles.inputWrapper}>
              <Car size={17} />

              <input
                id="vehicleModel"
                type="text"
                placeholder="Swift"
                value={vehicleModel}
                onChange={(e) => setVehicleModel(e.target.value)}
              />
            </div>
          </div>

          {/* Vehicle Color */}
          <div className={styles.inputGroup}>
            <label htmlFor="vehicleColor">Vehicle Color</label>

            <div className={styles.inputWrapper}>
              <Palette size={17} />

              <input
                id="vehicleColor"
                type="text"
                placeholder="White"
                value={vehicleColor}
                onChange={(e) => setVehicleColor(e.target.value)}
              />
            </div>
          </div>

          {/* Registration Number */}
          <div className={styles.inputGroup}>
            <label htmlFor="registrationNumber">Registration Number</label>

            <div className={styles.inputWrapper}>
              <Car size={17} />

              <input
                id="registrationNumber"
                type="text"
                placeholder="KA01AB1234"
                value={registrationNumber}
                onChange={(e) => setRegistrationNumber(e.target.value)}
              />
            </div>
          </div>

          {/* City */}
          <div className={styles.inputGroup}>
            <label htmlFor="city">City</label>

            <div className={styles.inputWrapper}>
              <MapPin size={17} />

              <input
                id="city"
                type="text"
                placeholder="Bangalore"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
          </div>

          {/* Error */}
          {error && <p className={styles.error}>{error}</p>}

          {/* Terms */}
          <div className={styles.terms}>
            <button
              type="button"
              className={`${styles.checkbox} ${agreed ? styles.checked : ""}`}
              onClick={() => setAgreed((prev) => !prev)}
              aria-label="Accept terms"
            >
              {agreed && <Check size={13} color="#ffffff" strokeWidth={3} />}
            </button>

            <p>
              I agree to the{" "}
              <button type="button" className={styles.termsLink}>
                Terms of Service
              </button>{" "}
              and{" "}
              <button type="button" className={styles.termsLink}>
                Privacy Policy
              </button>
            </p>
          </div>

          {/* Create Account */}
          <button
            type="button"
            className={`${styles.primaryButton} ${
              !agreed ? styles.disabled : ""
            }`}
            onClick={handleRegister}
            disabled={!agreed || loading}
          >
            {loading ? "Creating account..." : "Create Captain Account"}
          </button>
        </div>
      </div>

      {/* ================================ */}
      {/* LOGIN */}
      {/* ================================ */}

      <div className={styles.loginLink}>
        <p>
          Already have an account?{" "}
          <button type="button" onClick={() => navigate("/login")}>
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};

export default CaptainRegister;
