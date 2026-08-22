import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  Edit,
  Plus,
} from "lucide-react";

import styles from "./SavedPlaces.module.scss";

const places = [
  {
    icon: "🏠",
    label: "Home",
    address:
      "42, Saket Village, New Delhi 110017",
  },
  {
    icon: "💼",
    label: "Work",
    address:
      "Cyber Hub, DLF CyberCity, Gurugram",
  },
  {
    icon: "🏋️",
    label: "Gym",
    address:
      "Cult.fit, Hauz Khas Village, Delhi",
  },
  {
    icon: "🍽️",
    label: "Restaurant",
    address:
      "Indian Accent, The Lodhi, New Delhi",
  },
];

const SavedPlaces = () => {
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
          onClick={() => navigate("/profile")}
        >
          <ChevronLeft size={20} />
        </button>

        <h1>Saved Places</h1>

        <div className={styles.headerSpacer} />
      </header>

      {/* =====================================
          CONTENT
      ====================================== */}
      <main className={styles.content}>
        <section className={styles.placesList}>
          {places.map(
            ({
              icon,
              label,
              address,
            }) => (
              <div
                key={label}
                className={styles.placeCard}
              >
                {/* Place icon */}
                <div
                  className={
                    styles.placeIcon
                  }
                >
                  {icon}
                </div>

                {/* Place information */}
                <div
                  className={
                    styles.placeInfo
                  }
                >
                  <p>{label}</p>

                  <span>{address}</span>
                </div>

                {/* Edit */}
                <button
                  type="button"
                  className={
                    styles.editButton
                  }
                >
                  <Edit size={14} />
                </button>
              </div>
            )
          )}
        </section>

        {/* Add new place */}
        <button
          type="button"
          className={styles.addButton}
        >
          <Plus size={18} />
          Add New Place
        </button>
      </main>
    </div>
  );
};

export default SavedPlaces;