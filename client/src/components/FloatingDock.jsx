import { motion } from "framer-motion";
import { useStage } from "../context/StageContext";
import styles from "./FloatingDock.module.css";

export default function FloatingDock() {
  const { activeId, go, sections, index } = useStage();

  return (
    <motion.nav
      className={styles.dock}
      aria-label="Room navigation"
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.15 }}
    >
      <div className={styles.rail}>
        {sections.map((s) => {
          const on = s.id === activeId;
          return (
            <motion.button
              key={s.id}
              type="button"
              id={`tab-${s.id}`}
              role="tab"
              aria-selected={on}
              aria-controls={s.id}
              className={`${styles.pill} ${on ? styles.pillOn : ""}`}
              onClick={() => go(s.id)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              layout
            >
              <span className={styles.emoji} aria-hidden>
                {s.emoji}
              </span>
              <span className={styles.label}>{s.label}</span>
            </motion.button>
          );
        })}
      </div>
      <p className={styles.hint}>
        Room {index + 1}/{sections.length} · scroll, dock, or ← → keys
      </p>
    </motion.nav>
  );
}
