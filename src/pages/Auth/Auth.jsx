import { useNavigate } from "react-router-dom";
import styles from "./Auth.module.scss";
import RouteMap from "../Map/RouteMap";

const Auth = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.imageContainer}>
        <RouteMap
          pickup={{ lat: 12.9716, lng: 77.5946 }}
          destination={{ lat: 12.9352, lng: 77.6245 }}
        />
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
