import { useNavigate } from "react-router-dom";
import styles from "./Auth.module.scss";
import CityMap from "./components/CityMap/CityMap";
import { useTheme } from "../../context/useTheme";

const Auth = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  return (
    <div className={styles.container}>
      <div className={styles.imageContainer}>
        <CityMap theme={theme} variant="home" />
      </div>

      <div className={styles.formContainer}>
        <div className={styles.formContainer}>
          <div className={styles.content}>
            <div>
              <h1 className={styles.heading}>
                Move smarter.
                <br />
                <span>Arrive better.</span>
              </h1>

              <p className={styles.description}>
                Premium rides, real-time tracking, and transparent pricing — all
                in one beautifully crafted app.
              </p>
            </div>
            <div className={styles.buttonsContainer}>
              <div className={styles.buttons}>
                <button
                  className={styles.primaryBtn}
                  onClick={() => navigate("/login")}
                >
                  Join as User
                </button>
              </div>

              <div className={styles.buttons}>
                <button
                  className={styles.primaryBtn}
                  onClick={() => navigate("/captain-login")}
                >
                  Join as Captain
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
