import styles from "./Badge.module.scss";

const Badge = ({
  children,
  color = "indigo",
  className = "",
}) => {
  return (
    <span
      className={`${styles.badge} ${styles[color]} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;