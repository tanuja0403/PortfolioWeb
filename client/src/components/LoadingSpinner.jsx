import styles from "./LoadingSpinner.module.css";

export default function LoadingSpinner({ fullPage }) {
  return (
    <div className={fullPage ? styles.wrapFull : styles.wrap}>
      <div className={styles.spinner} role="status" aria-label="Loading">
        <span className="sr-only">Loading</span>
      </div>
    </div>
  );
}
