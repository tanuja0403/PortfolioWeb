import { motion } from "framer-motion";
import { skillCategories } from "../data/siteContent";
import ScrollReveal from "./ScrollReveal";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.inner}>
        <ScrollReveal>
          <p className={styles.kicker}>Skills</p>
          <h2 className={styles.heading}>Toolbox energy</h2>
          <p className={styles.sub}>Grouped stacks — hover tags for a little lift.</p>
        </ScrollReveal>
        <div className={styles.grid}>
          {skillCategories.map((cat, i) => {
            const signal = typeof cat.signal === "number" ? cat.signal : 0.86;
            return (
              <ScrollReveal key={cat.title} delay={i * 0.07}>
                <motion.article
                  className={styles.card}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                >
                  <div className={styles.cardHead}>
                    <h3 className={styles.cardTitle}>{cat.title}</h3>
                    <span className={styles.signalLabel}>Focus</span>
                  </div>
                  <div className={styles.signalTrack} aria-hidden>
                    <motion.div
                      className={styles.signalFill}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.round(signal * 100)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.05 }}
                    />
                  </div>
                  <ul className={styles.pills}>
                    {cat.items.map((item) => (
                      <motion.li
                        key={item}
                        className={styles.pill}
                        whileHover={{ scale: 1.04, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
