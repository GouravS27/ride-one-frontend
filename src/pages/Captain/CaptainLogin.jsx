import { useNavigate } from "react-router-dom";
import {
  Car,
  Phone,
  Lock,
  ChevronLeft,
} from "lucide-react";

import styles from "./CaptainLogin.module.scss";

const CaptainLogin = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      {/* =====================================
          HEADER
      ====================================== */}
      <header className={styles.header}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate("/login")}
        >
          <ChevronLeft size={20} />
        </button>
      </header>

      {/* =====================================
          LOGIN CONTENT
      ====================================== */}
      <main className={styles.content}>
        {/* Captain Badge */}
        <div className={styles.badge}>
          <Car size={36} />
        </div>

        <h1>Captain Portal</h1>

        <p className={styles.subtitle}>
          Drive. Earn. Thrive.
        </p>

        {/* =====================================
            FORM
        ====================================== */}
        <form
          className={styles.form}
          onSubmit={(e) => {
            e.preventDefault();
            navigate("/captain-dashboard");
          }}
        >
          {/* Phone */}
          <div className={styles.inputGroup}>
            <label htmlFor="phone">
              Phone Number
            </label>

            <div className={styles.inputWrapper}>
              <Phone size={16} />

              <input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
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
              />
            </div>
          </div>

          {/* Login */}
          <button
            type="submit"
            className={styles.loginButton}
          >
            Sign In as Captain
          </button>

          {/* Divider */}
          <div className={styles.divider}>
            <span />
            <p>or</p>
            <span />
          </div>

          {/* Google */}
          <button
            type="button"
            className={styles.googleButton}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
            >
              <path
                d="M17.1 9.2c0-.6-.1-1.2-.2-1.7H9v3.3h4.5c-.2 1-.8 1.9-1.7 2.4v2h2.7c1.6-1.5 2.6-3.7 2.6-6Z"
                fill="#4285F4"
              />

              <path
                d="M9 18c2.2 0 4.1-.7 5.5-2l-2.7-2c-.7.5-1.7.8-2.8.8-2.2 0-4-1.4-4.6-3.4H1.6v2C3 16 5.8 18 9 18Z"
                fill="#34A853"
              />

              <path
                d="M4.4 11.4A5.4 5.4 0 0 1 4.1 9c0-.8.1-1.6.3-2.4V4.6H1.6A9 9 0 0 0 0 9c0 1.5.4 2.8 1 4l3.4-1.6Z"
                fill="#FBBC05"
              />

              <path
                d="M9 3.6c1.2 0 2.3.4 3.2 1.2l2.4-2.4C13.1.7 11.2 0 9 0 5.8 0 3 2 1.6 4.6l2.8 2C5 4.9 6.8 3.6 9 3.6Z"
                fill="#EA4335"
              />
            </svg>

            Continue with Google
          </button>
        </form>
      </main>

      {/* =====================================
          REGISTER
      ====================================== */}
      <footer className={styles.footer}>
        <p>
          New captain?{" "}
          <button
            type="button"
            onClick={() =>
              navigate("/captain-register")
            }
          >
            Register to drive
          </button>
        </p>
      </footer>
    </div>
  );
};

export default CaptainLogin;