import styles from "./PrimaryBtn.module.scss";

const PrimaryBtn = ({
  children,
  onClick,
  variant = "primary",
  disabled = false,
  className = "",
  fullWidth = true,
  size = "lg",
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`
        ${styles.button}
        ${styles[size]}
        ${styles[variant]}
        ${fullWidth ? styles.fullWidth : ""}
        ${disabled ? styles.disabled : ""}
        ${className}
      `.trim()}
    >
      {children}
    </button>
  );
};

export default PrimaryBtn;