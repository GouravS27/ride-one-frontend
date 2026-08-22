import { ChevronLeft } from "lucide-react";
import styles from "./ScreenHeader.module.scss";

const ScreenHeader = ({
  title,
  subtitle,
  onBack,
  navigate,
  rightEl,
}) => {
  return (
    <div className={styles.header}>

      {onBack && navigate && (
        <button
          type="button"
          onClick={() => navigate(onBack)}
          className={styles.backButton}
        >
          <ChevronLeft size={20} />
        </button>
      )}

      <div className={styles.content}>
        <h1 className={styles.title}>
          {title}
        </h1>

        {subtitle && (
          <p className={styles.subtitle}>
            {subtitle}
          </p>
        )}
      </div>

      {rightEl && (
        <div className={styles.right}>
          {rightEl}
        </div>
      )}

    </div>
  );
};

export default ScreenHeader;