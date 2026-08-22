import styles from "./StatusBar.module.scss";

const StatusBar = ({
  transparent = false,
}) => {
  const time = new Date().toLocaleTimeString(
    "en-US",
    {
      hour: "numeric",
      minute: "2-digit",
    }
  );

  return (
    <div
      className={`${styles.container} ${
        transparent
          ? styles.transparent
          : styles.normal
      }`}
    >
      {/* Time */}
      <span className={styles.time}>
        {time}
      </span>

      {/* Right side */}
      <div className={styles.right}>
        {/* Signal */}
        <div className={styles.signal}>
          {[3, 5, 7, 9].map(
            (height, index) => (
              <div
                key={index}
                className={`${styles.signalBar} ${
                  index < 3
                    ? styles.full
                    : styles.dim
                }`}
                style={{
                  height: `${height}px`,
                }}
              />
            )
          )}
        </div>

        {/* WiFi */}
        <svg
          className={styles.wifi}
          width="15"
          height="11"
          viewBox="0 0 15 11"
          fill="currentColor"
        >
          <path d="M7.5 2.5C9.8 2.5 11.8 3.5 13.2 5.1L14.5 3.8C12.8 1.9 10.3.7 7.5.7 4.7.7 2.2 1.9.5 3.8L1.8 5.1C3.2 3.5 5.2 2.5 7.5 2.5Z" />

          <path d="M7.5 5.5C9 5.5 10.4 6.1 11.4 7.2L12.7 5.9C11.3 4.5 9.5 3.7 7.5 3.7 5.5 3.7 3.7 4.5 2.3 5.9L3.6 7.2C4.6 6.1 6 5.5 7.5 5.5Z" />

          <circle
            cx="7.5"
            cy="9.5"
            r="1.5"
          />
        </svg>

        {/* Battery */}
        <div className={styles.battery}>
          <div className={styles.batteryBody}>
            <div className={styles.batteryFill} />
          </div>

          <div className={styles.batteryTip} />
        </div>
      </div>
    </div>
  );
};

export default StatusBar;