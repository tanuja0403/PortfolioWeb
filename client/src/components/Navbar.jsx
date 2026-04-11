import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useStage } from "../context/StageContext";
import { profile } from "../data/siteContent";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { activeId, go, sections } = useStage();
  const [menuOpen, setMenuOpen] = useState(false);

  const select = (id) => {
    go(id);
    setMenuOpen(false);
  };

  return (
    <motion.header className={styles.bar} layout transition={{ duration: 0.25 }}>
      <div className={styles.inner}>
        <motion.button
          type="button"
          className={styles.brand}
          onClick={() => select("hero")}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          <span className={styles.dot} aria-hidden />
          {profile.name}
        </motion.button>
        <nav className={styles.nav} aria-label="Primary">
          {sections.map((l) => (
            <motion.button
              key={l.id}
              type="button"
              className={`${styles.link} ${l.id === activeId ? styles.linkOn : ""}`}
              aria-current={l.id === activeId ? "true" : undefined}
              onClick={() => select(l.id)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className={styles.linkEmoji} aria-hidden>
                {l.emoji}
              </span>
              {l.label}
            </motion.button>
          ))}
        </nav>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.menuToggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            Menu
          </button>
          <motion.button
            type="button"
            className={styles.themeBtn}
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            {theme === "light" ? "Dark" : "Light"}
          </motion.button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            className={styles.mobileNav}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.mobileInner}>
              {sections.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  className={`${styles.mobileLink} ${l.id === activeId ? styles.mobileLinkOn : ""}`}
                  onClick={() => select(l.id)}
                >
                  <span aria-hidden>{l.emoji}</span> {l.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
