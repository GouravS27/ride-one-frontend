import { useNavigate } from "react-router-dom";
import { Plus, ChevronLeft } from "lucide-react";

import styles from "./PaymentMethods.module.scss";

const methods = [
  {
    icon: "📱",
    label: "Google Pay",
    sub: "alex@gpay · Default",
    badge: "UPI",
  },
  {
    icon: "💳",
    label: "Visa •••• 4242",
    sub: "Expires 08/28",
    badge: "Card",
  },
  {
    icon: "📊",
    label: "HDFC Net Banking",
    sub: "alex.j@hdfc.com",
    badge: "Bank",
  },
  {
    icon: "💵",
    label: "Cash",
    sub: "Pay after ride",
    badge: "Cash",
  },
];

const PaymentMethods = () => {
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

        <h1>Payment Methods</h1>

        <div className={styles.headerSpacer} />
      </header>

      {/* =====================================
          CONTENT
      ====================================== */}
      <main className={styles.content}>
        {/* Payment methods */}
        <section className={styles.methodsCard}>
          {methods.map(
            (
              {
                icon,
                label,
                sub,
                badge,
              },
              index
            ) => (
              <button
                type="button"
                key={label}
                className={`${styles.method} ${
                  index > 0
                    ? styles.methodBorder
                    : ""
                }`}
              >
                <div className={styles.methodIcon}>
                  {icon}
                </div>

                <div
                  className={styles.methodInfo}
                >
                  <p>{label}</p>
                  <span>{sub}</span>
                </div>

                <span className={styles.badge}>
                  {badge}
                </span>
              </button>
            )
          )}
        </section>

        {/* Add payment method */}
        <button
          type="button"
          className={styles.addButton}
        >
          <Plus size={18} />
          Add Payment Method
        </button>
      </main>
    </div>
  );
};

export default PaymentMethods;