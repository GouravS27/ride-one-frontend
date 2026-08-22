import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  User,
  Phone,
  Camera,
  CheckCircle,
} from "lucide-react";

import styles from "./Profile.module.scss";

const Profile = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div className={styles.container}>
      {/* =========================
          HEADER
      ========================== */}
      <div className={styles.header}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate("/register")}
          aria-label="Go back"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          type="button"
          className={styles.skipButton}
          onClick={() => navigate("/rider-home")}
        >
          Skip
        </button>
      </div>

      {/* =========================
          CONTENT
      ========================== */}
      <div className={styles.content}>
        <div className={styles.heading}>
          <h1>Complete profile</h1>

          <p>
            Almost there! Add your photo
          </p>
        </div>

        {/* =========================
            AVATAR
        ========================== */}
        <div className={styles.avatarSection}>
          <div className={styles.avatarWrapper}>
            <div className={styles.avatar}>
              <User size={40} />
            </div>

            <button
              type="button"
              className={styles.cameraButton}
              aria-label="Add profile photo"
            >
              <Camera size={16} />
            </button>
          </div>

          <p>Tap to add photo</p>
        </div>

        {/* =========================
            FORM
        ========================== */}
        <div className={styles.form}>
          {/* Name */}
          <div className={styles.inputGroup}>
            <label htmlFor="name">
              Full Name
            </label>

            <div className={styles.inputWrapper}>
              <User size={17} />

              <input
                id="name"
                type="text"
                placeholder="Alex Johnson"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
              />
            </div>
          </div>

          {/* Phone */}
          <div className={styles.inputGroup}>
            <label htmlFor="phone">
              Phone
            </label>

            <div className={styles.inputWrapper}>
              <Phone size={17} />

              <input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
              />
            </div>
          </div>

          {/* Email */}
          <div className={styles.inputGroup}>
            <label htmlFor="email">
              Email
            </label>

            <div className={styles.inputWrapper}>
              <User size={17} />

              <input
                id="email"
                type="email"
                placeholder="alex@example.com"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />
            </div>
          </div>

          {/* Save */}
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => navigate("/rider-home")}
          >
            <CheckCircle size={18} />
            Save & Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;