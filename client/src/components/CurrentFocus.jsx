import { motion } from "framer-motion";
import { currentFocus } from "../data/siteContent";
import styles from "./CurrentFocus.module.css";

export default function CurrentFocus() {
  return (
    <motion.div
      className={styles.wrap}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className={styles.label}>{currentFocus.label}</span>
      <p className={styles.title}>{currentFocus.title}</p>
      <p className={styles.detail}>{currentFocus.detail}</p>
      <span className={styles.dots} aria-hidden>
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
      </span>
    </motion.div>
  );
}
