import StatusBar from "./StatusBar";
import styles from "./ScreenShell.module.scss";

const ScreenShell = ({
  children,
  statusBar = true,
  theme,
  className = "",
  scrollable = true,
}) => {
  return (
    <div className={`${styles.shell} ${className}`}>

      {statusBar && (
        <StatusBar theme={theme} />
      )}

      <div
        className={
          scrollable
            ? styles.content
            : `${styles.content} ${styles.noScroll}`
        }
      >
        {children}
      </div>

    </div>
  );
};

export default ScreenShell;