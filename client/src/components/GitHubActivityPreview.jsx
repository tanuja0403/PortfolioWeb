import { motion } from "framer-motion";
import { profile } from "../data/siteContent";
import styles from "./GitHubActivityPreview.module.css";

/** Decorative contribution-style grid (UI only, no API). */
export default function GitHubActivityPreview() {
  const cells = Array.from({ length: 49 }, (_, i) => ({
    id: i,
    opacity: 0.28 + ((i * 7) % 5) * 0.12,
  }));

  return (
    <motion.div
      className={styles.wrap}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.58, duration: 0.5 }}
    >
      <div className={styles.head}>
        <span className={styles.badge}>Preview</span>
        <a className={styles.link} href={profile.social.github} target="_blank" rel="noreferrer">
          GitHub →
        </a>
      </div>
      <p className={styles.caption}>Rhythm of commits (illustrative)</p>
      <div className={styles.grid} aria-hidden>
        {cells.map((c, i) => (
          <motion.span
            key={c.id}
            className={styles.cell}
            style={{ opacity: c.opacity }}
            initial={{ opacity: 0.2, scale: 0.88 }}
            animate={{ opacity: c.opacity, scale: 1 }}
            transition={{ delay: 0.55 + i * 0.01, type: "spring", stiffness: 420, damping: 30 }}
          />
        ))}
      </div>
    </motion.div>
  );
}
