import { Star } from "lucide-react";
import styles from "./Stars.module.scss";

const Stars = ({
  rating,
  size = 16,
}) => {
  return (
    <div className={styles.stars}>
      {[1, 2, 3, 4, 5].map((star) => {
        const active = star <= rating;

        return (
          <Star
            key={star}
            size={size}
            fill={active ? "#F59E0B" : "none"}
            strokeWidth={1.5}
            className={
              active
                ? styles.active
                : styles.inactive
            }
          />
        );
      })}
    </div>
  );
};

export default Stars;