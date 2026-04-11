import { motion } from "framer-motion";
import styles from "./StagePanel.module.css";

export default function StagePanel({ band = "a", children }) {
  return (
    <motion.div
      className={`${styles.panel} ${band === "b" ? styles.bandB : styles.bandA}`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ type: "spring", stiffness: 220, damping: 28 }}
    >
      <div className={styles.edge} aria-hidden />
      <div className={styles.shimmy}>
        <div className={styles.panelInner}>{children}</div>
      </div>
    </motion.div>
  );
}
