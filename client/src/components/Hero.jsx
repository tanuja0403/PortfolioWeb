import { motion } from "framer-motion";
import { profile, heroTypingPhrases } from "../data/siteContent";
import { useStage } from "../context/StageContext";
import TypingCycle from "./effects/TypingCycle";
import CurrentFocus from "./CurrentFocus";
import GitHubActivityPreview from "./GitHubActivityPreview";
import styles from "./Hero.module.css";

export default function Hero() {
  const { go } = useStage();

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.glow} aria-hidden />
      <div className={styles.layout}>
        <div className={styles.copy}>
          <motion.p
            className={styles.eyebrow}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            Hello, I am
          </motion.p>
          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.04 }}
          >
            {profile.name}
          </motion.h1>
          <motion.p
            className={styles.role}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
          >
            {profile.role}
          </motion.p>
          <TypingCycle phrases={heroTypingPhrases} />
          <motion.p
            className={styles.tag}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
          >
            {profile.tagline}
          </motion.p>
          <motion.div
            className={styles.ctas}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.28 }}
          >
            <motion.button
              type="button"
              className={styles.primary}
              onClick={() => go("projects")}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
            >
              View projects
            </motion.button>
            <motion.button
              type="button"
              className={styles.secondary}
              onClick={() => go("proofs")}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
            >
              Certificates
            </motion.button>
            <motion.button
              type="button"
              className={styles.ghost}
              onClick={() => go("contact")}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Contact
            </motion.button>
          </motion.div>
          <motion.p
            className={styles.hint}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.45 }}
          >
            Scroll for the full story — dock and arrow keys still work.
          </motion.p>
        </div>
        <aside className={styles.aside}>
          <CurrentFocus />
          <GitHubActivityPreview />
        </aside>
      </div>
    </section>
  );
}
