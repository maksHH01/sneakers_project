import styles from "./styles.module.css";

function Toast({ message, show }) {
  return show ? <div className={styles.toast}>{message}</div> : null;
}

export default Toast;
