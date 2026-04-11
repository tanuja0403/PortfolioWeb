import { motion } from "framer-motion";
import { experience } from "../data/siteContent";
import ScrollReveal from "./ScrollReveal";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.inner}>
        <ScrollReveal>
          <p className={styles.kicker}>Journey</p>
          <h2 className={styles.heading}>Experience & highlights</h2>
          <p className={styles.sub}>Drag sideways — each card is a snap point.</p>
        </ScrollReveal>
        <motion.div
          className={styles.filmWrap}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.filmstrip} tabIndex={0}>
            <ol className={styles.timeline}>
              {experience.map((item, i) => (
                <li key={`${item.title}-${item.period}`} className={styles.item}>
                  <ScrollReveal delay={i * 0.05} className={styles.reveal}>
                    <span className={styles.badge}>{item.type}</span>
                    <motion.div
                      className={styles.body}
                      whileHover={{ y: -4, rotate: -0.3 }}
                      transition={{ type: "spring", stiffness: 320, damping: 22 }}
                    >
                      <div className={styles.row}>
                        <h3 className={styles.title}>{item.title}</h3>
                        <span className={styles.period}>{item.period}</span>
                      </div>
                      <p className={styles.org}>{item.org}</p>
                      <p className={styles.desc}>{item.description}</p>
                    </motion.div>
                  </ScrollReveal>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
