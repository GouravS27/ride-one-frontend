import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, User, Lock, Eye, EyeOff } from "lucide-react";

import styles from "./Login.module.scss";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../../../redux/slices/authSlice";
import axiosApi from "../../../../api/api";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("test@test.com");
  const [password, setPassword] = useState("Test@123");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // * Handle login function
  const handleLogin = async () => {
    if (!email.trim() || !password) {
      return;
    }

    try {
      setLoading(true);

      const response = await axiosApi.post("/user/auth/login", {
        email: email.trim(),
        password,
      });

      const { accessToken, user } = response.data;

      dispatch(
        setCredentials({
          account: response.data.account,
          accessToken,
          user,
          role: "user",
        }),
      );

      navigate("/rider-home");
    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <button
          type="button"
          onClick={() => navigate("/")}
          className={styles.backButton}
          aria-label="Go back"
        >
          <ChevronLeft size={20} />
        </button>
      </div>

      {/* Form */}
      <div className={styles.heading}>
        <h1>Welcome back</h1>

        <p>Sign in to your Ride One account</p>
      </div>
      <div className={styles.form}>
        {/* Email */}
        <div className={styles.inputGroup}>
          <label htmlFor="email">Email or Phone</label>

          <div className={styles.inputWrapper}>
            <User size={17} />

            <input
              id="email"
              type="text"
              placeholder="you@example.com"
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
              placeholder="Enter your password"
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

        {/* Forgot Password */}
        <div className={styles.forgotPassword}>
          <button type="button">Forgot password?</button>
        </div>

        {/* Sign In */}
        <button
          type="button"
          className={styles.primaryButton}
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </div>

      {/* Register */}
      <div className={styles.register}>
        <p>
          Don't have an account?{" "}
          <button type="button" onClick={() => navigate("/register")}>
            Create one
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
