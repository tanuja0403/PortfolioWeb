import { motion } from "framer-motion";
import { profile } from "../data/siteContent";
import ScrollReveal from "./ScrollReveal";
import TypingCycle from "./effects/TypingCycle";
import styles from "./About.module.css";

const aboutTeasers = [
  "I care about clarity, accessibility, and maintainable code.",
  "I like products that respect people's time.",
];

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        <ScrollReveal>
          <p className={styles.kicker}>About</p>
          <h2 className={styles.heading}>Human behind the commits</h2>
          <TypingCycle phrases={aboutTeasers} typingMs={32} pauseMs={2200} className={styles.typing} />
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <motion.div
            className={styles.glass}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className={styles.lead}>{profile.about}</p>
            <motion.a
              className={styles.resume}
              href={profile.resumePath}
              download
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Download resume
            </motion.a>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
