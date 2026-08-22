import { useNavigate } from "react-router-dom";
import {
  TrendingUp,
  Car,
  Plus,
  ChevronLeft,
} from "lucide-react";

import styles from "./Wallet.module.scss";

const transactions = [
  {
    date: "Today",
    desc: "Ride — India Gate",
    amount: -229,
    type: "debit",
  },
  {
    date: "Today",
    desc: "Referral bonus",
    amount: 100,
    type: "credit",
  },
  {
    date: "Yesterday",
    desc: "Added via UPI",
    amount: 500,
    type: "credit",
  },
  {
    date: "Aug 11",
    desc: "Ride — South Extension",
    amount: -149,
    type: "debit",
  },
  {
    date: "Aug 10",
    desc: "Promo credit",
    amount: 50,
    type: "credit",
  },
  {
    date: "Aug 9",
    desc: "Ride — IGI Airport",
    amount: -599,
    type: "debit",
  },
];

const quickAmounts = [
  "₹100",
  "₹500",
  "₹1,000",
  "₹2,000",
];

const Wallet = () => {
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
          onClick={() =>
            navigate("/profile")
          }
        >
          <ChevronLeft size={20} />
        </button>

        <h1>Wallet</h1>

        <div className={styles.headerSpacer} />
      </header>

      <main className={styles.content}>
        {/* =====================================
            BALANCE CARD
        ====================================== */}
        <section className={styles.balanceCard}>
          <p className={styles.balanceLabel}>
            RideX Wallet Balance
          </p>

          <h2>₹850</h2>

          <div className={styles.balanceBottom}>
            <div>
              <p>Rewards Points</p>
              <strong>1,240 pts</strong>
            </div>

            <button
              type="button"
              className={styles.addMoneyButton}
            >
              <Plus size={15} />
              Add Money
            </button>
          </div>
        </section>

        {/* =====================================
            QUICK ADD
        ====================================== */}
        <section className={styles.card}>
          <p className={styles.sectionTitle}>
            Quick Add
          </p>

          <div className={styles.quickAdd}>
            {quickAmounts.map((amount) => (
              <button
                key={amount}
                type="button"
                className={styles.amountButton}
              >
                {amount}
              </button>
            ))}
          </div>
        </section>

        {/* =====================================
            TRANSACTIONS
        ====================================== */}
        <section className={styles.transactionsSection}>
          <p className={styles.sectionTitle}>
            Recent Transactions
          </p>

          <div className={styles.transactionCard}>
            {transactions.map(
              (transaction, index) => {
                const isCredit =
                  transaction.type ===
                  "credit";

                return (
                  <div
                    key={`${transaction.date}-${transaction.desc}`}
                    className={`${styles.transaction} ${
                      index > 0
                        ? styles.transactionBorder
                        : ""
                    }`}
                  >
                    <div
                      className={`${styles.transactionIcon} ${
                        isCredit
                          ? styles.creditIcon
                          : styles.debitIcon
                      }`}
                    >
                      {isCredit ? (
                        <TrendingUp
                          size={17}
                        />
                      ) : (
                        <Car size={17} />
                      )}
                    </div>

                    <div
                      className={
                        styles.transactionInfo
                      }
                    >
                      <p>
                        {transaction.desc}
                      </p>

                      <span>
                        {transaction.date}
                      </span>
                    </div>

                    <strong
                      className={
                        isCredit
                          ? styles.creditAmount
                          : styles.debitAmount
                      }
                    >
                      {isCredit ? "+" : "−"}₹
                      {Math.abs(
                        transaction.amount
                      )}
                    </strong>
                  </div>
                );
              }
            )}
          </div>
        </section>
      </main>

      {/* =====================================
          BOTTOM NAV
      ====================================== */}
      <nav className={styles.bottomNav}>
        <button
          type="button"
          onClick={() =>
            navigate("/rider-home")
          }
        >
          Home
        </button>

        <button
          type="button"
          onClick={() =>
            navigate("/ride-history")
          }
        >
          Rides
        </button>

        <button
          type="button"
          className={styles.activeNav}
        >
          Wallet
        </button>

        <button
          type="button"
          onClick={() =>
            navigate("/profile")
          }
        >
          Profile
        </button>
      </nav>
    </div>
  );
};

export default Wallet;