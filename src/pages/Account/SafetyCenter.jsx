import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Phone,
  Share2,
  Headphones,
  AlertTriangle,
  Shield,
  Plus,
  PhoneCall,
  ChevronLeft,
} from "lucide-react";

import styles from "./SafetyCenter.module.scss";

const safetyFeatures = [
  {
    icon: Share2,
    label: "Share Trip",
    desc: "Share live location",
    color: "indigo",
  },
  {
    icon: Headphones,
    label: "RideX Support",
    desc: "24/7 live help",
    color: "cyan",
  },
  {
    icon: AlertTriangle,
    label: "Report Issue",
    desc: "Report unsafe behavior",
    color: "amber",
  },
  {
    icon: Shield,
    label: "Trip Insurance",
    desc: "₹5L accident cover",
    color: "green",
  },
];

const emergencyContacts = [
  {
    name: "Priya Johnson",
    relation: "Sister",
    phone: "+91 98765 11111",
  },
  {
    name: "Arun Johnson",
    relation: "Father",
    phone: "+91 98765 22222",
  },
];

const SafetyCenter = () => {
  const navigate = useNavigate();

  const [isHolding, setIsHolding] = useState(false);

  const handleSOSStart = () => {
    setIsHolding(true);
  };

  const handleSOSStop = () => {
    setIsHolding(false);
  };

  return (
    <div className={styles.container}>
      {/* =====================================
          HEADER
      ====================================== */}
      <header className={styles.header}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate("/profile")}
        >
          <ChevronLeft size={20} />
        </button>

        <h1>Safety Center</h1>

        <div className={styles.headerSpacer} />
      </header>

      <main className={styles.content}>
        {/* =====================================
            EMERGENCY SOS
        ====================================== */}
        <section className={styles.sosCard}>
          <div className={styles.sosIcon}>
            <Phone size={32} />
          </div>

          <h2>Emergency SOS</h2>

          <p>
            Instantly calls local emergency
            services
          </p>

          <button
            type="button"
            className={`${styles.sosButton} ${
              isHolding
                ? styles.sosButtonActive
                : ""
            }`}
            onMouseDown={handleSOSStart}
            onMouseUp={handleSOSStop}
            onMouseLeave={handleSOSStop}
            onTouchStart={handleSOSStart}
            onTouchEnd={handleSOSStop}
          >
            {isHolding
              ? "Release to Cancel"
              : "Hold for SOS"}
          </button>
        </section>

        {/* =====================================
            SAFETY FEATURES
        ====================================== */}
        <section className={styles.featureGrid}>
          {safetyFeatures.map(
            ({
              icon: Icon,
              label,
              desc,
              color,
            }) => (
              <button
                key={label}
                type="button"
                className={
                  styles.featureCard
                }
              >
                <div
                  className={`${styles.featureIcon} ${
                    styles[color]
                  }`}
                >
                  <Icon size={21} />
                </div>

                <p>{label}</p>

                <span>{desc}</span>
              </button>
            )
          )}
        </section>

        {/* =====================================
            EMERGENCY CONTACTS
        ====================================== */}
        <section
          className={styles.contactsCard}
        >
          <div
            className={
              styles.contactsHeader
            }
          >
            <p>Emergency Contacts</p>

            <button
              type="button"
              className={styles.addButton}
            >
              <Plus size={14} />
              Add
            </button>
          </div>

          <div className={styles.contactsList}>
            {emergencyContacts.map(
              ({
                name,
                relation,
                phone,
              }) => (
                <div
                  key={name}
                  className={
                    styles.contact
                  }
                >
                  <div
                    className={
                      styles.contactAvatar
                    }
                  >
                    👤
                  </div>

                  <div
                    className={
                      styles.contactInfo
                    }
                  >
                    <p>{name}</p>

                    <span>
                      {relation} · {phone}
                    </span>
                  </div>

                  <button
                    type="button"
                    className={
                      styles.callButton
                    }
                  >
                    <PhoneCall size={16} />
                  </button>
                </div>
              )
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default SafetyCenter;