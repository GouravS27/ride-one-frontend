import styles from "./ScreenShell.module.scss";

const ScreenShell = ({
  children,
  className = "",
  scrollable = true,
}) => {
  return (
    <div className={`${styles.shell} ${className}`}>

     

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