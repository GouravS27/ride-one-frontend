import styles from "./Card.module.scss";

const Card = ({
  children,
  className = "",
  onClick,
}) => {
  const cardClassName = `
    ${styles.card}
    ${onClick ? styles.clickable : ""}
    ${className}
  `.trim();

  return (
    <div
      onClick={onClick}
      className={cardClassName}
    >
      {children}
    </div>
  );
};

export default Card;