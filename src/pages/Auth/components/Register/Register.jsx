
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  User,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Check,
} from "lucide-react";

import styles from "./Register.module.scss";
import axiosApi from "../../../../api/api";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("Test@123");
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const [buttonText, setButtonText] = useState("Create Account");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const delay = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  const handleRegister = async () => {
    setError("");

    // Basic validation
    if (!name.trim() || !phone.trim() || !email.trim() || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    if (!agreed) {
      setError("Please accept the Terms of Service");
      return;
    }

    try {
      setLoading(true);

      // Initial 1-second delay
      await delay(1000);

      setButtonText("Creating account...");

      // Registration API
      const response = await axiosApi.post("/user/auth/register", {
        fullName: name.trim(),
        phoneNumber: phone.trim(),
        email: email.trim(),
        password,
        userType: "rider",
      });

      console.log("Register response:", response.data);

      // Success message
      setButtonText("✓ Created Successfully");

      // Display success for 2 seconds
      await delay(2000);

      // Navigate to login
      navigate("/login");

    } catch (error) {
      console.error("Registration failed:", error);

      if (error.response) {
        setError(
          typeof error.response.data === "string"
            ? error.response.data
            : error.response.data?.message || "Registration failed"
        );
      } else {
        setError("Unable to connect to server");
      }

      setButtonText("Create Account");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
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

      <div className={styles.formSection}>
        <div className={styles.heading}>
          <h1>Create account</h1>
          <p>Join thousands of smart riders</p>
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
              <User size={17} />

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
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && <p className={styles.error}>{error}</p>}

          {/* Terms */}
          <div className={styles.terms}>
            <button
              type="button"
              className={`${styles.checkbox} ${
                agreed ? styles.checked : ""
              }`}
              onClick={() => setAgreed((prev) => !prev)}
              aria-label="Accept terms"
              disabled={loading}
            >
              {agreed && (
                <Check
                  size={13}
                  color="#ffffff"
                  strokeWidth={3}
                />
              )}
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
              !agreed || loading ? styles.disabled : ""
            }`}
            onClick={handleRegister}
            disabled={!agreed || loading}
          >
            {buttonText}
          </button>
        </div>
      </div>

      <div className={styles.loginLink}>
        <p>
          Already have an account?{" "}
          <button onClick={() => navigate("/login")}>
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;
