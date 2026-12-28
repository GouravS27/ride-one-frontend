import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import {
  Car,
  Mail,
  Lock,
  ChevronLeft,
} from "lucide-react";

import styles from "./CaptainLogin.module.scss";
import axiosApi from "../../api/api";
import { setCredentials } from "../../redux/slices/authSlice";

const CaptainLogin = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("captain@gmail.com");
  const [password, setPassword] = useState("Test@123");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    // Validate required fields
    if (!email.trim() || !password) {
      setError("Please enter your email and password");
      return;
    }

    try {
      setLoading(true);

      const response = await axiosApi.post(
        "/captain/auth/login",
        {
          email: email.trim().toLowerCase(),
          password,
        },
      );

      console.log(
        "Captain login response:",
        response.data,
      );

      const {
        accessToken,
        captain,
      } = response.data;

      // Store captain as account in shared auth Redux state
      dispatch(
        setCredentials({
          account: captain,
          accessToken,
          role: "captain",
        }),
      );

      // Login successful
      navigate("/captain-dashboard");
    } catch (error) {
      console.error(
        "Captain login failed:",
        error,
      );

      if (error.response) {
        const responseData = error.response.data;

        setError(
          typeof responseData === "string"
            ? responseData
            : responseData?.message ||
                "Login failed",
        );
      } else if (error.request) {
        setError("Unable to connect to server");
      } else {
        setError(
          "Something went wrong. Please try again.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* HEADER */}

      <header className={styles.header}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate("/login")}
        >
          <ChevronLeft size={20} />
        </button>
      </header>

      {/* LOGIN CONTENT */}

      <main className={styles.content}>
        {/* Captain Badge */}

        <div className={styles.badge}>
          <Car size={36} />
        </div>

        <h1>Captain Portal</h1>

        <p className={styles.subtitle}>
          Drive. Earn. Thrive.
        </p>

        {/* FORM */}

        <form
          className={styles.form}
          onSubmit={handleLogin}
        >
          {/* Email */}

          <div className={styles.inputGroup}>
            <label htmlFor="email">
              Email
            </label>

            <div className={styles.inputWrapper}>
              <Mail size={16} />

              <input
                id="email"
                type="email"
                placeholder="alex@example.com"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                autoComplete="email"
              />
            </div>
          </div>

          {/* Password */}

          <div className={styles.inputGroup}>
            <label htmlFor="password">
              Password
            </label>

            <div className={styles.inputWrapper}>
              <Lock size={16} />

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                autoComplete="current-password"
              />
            </div>
          </div>

          {/* Error */}

          {error && (
            <p className={styles.error}>
              {error}
            </p>
          )}

          {/* Login */}

          <button
            type="submit"
            className={styles.loginButton}
            disabled={loading}
          >
            {loading
              ? "Signing in..."
              : "Sign In as Captain"}
          </button>
        </form>
      </main>

      {/* REGISTER */}

      <footer className={styles.footer}>
        <p>
          New captain?{" "}
          <button
            type="button"
            onClick={() =>
              navigate("/captain-register")
            }
          >
            Register as Captain
          </button>
        </p>
      </footer>
    </div>
  );
};

export default CaptainLogin;