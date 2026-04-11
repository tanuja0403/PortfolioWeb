import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchProjects } from "../services/api";
import ScrollReveal from "./ScrollReveal";
import LoadingSpinner from "./LoadingSpinner";
import styles from "./Projects.module.css";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchProjects();
        if (!cancelled) setProjects(Array.isArray(data) ? data : []);
      } catch (e) {
        if (!cancelled) setError("Could not load projects. Is the API running?");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <ScrollReveal>
          <p className={styles.kicker}>Projects</p>
          <h2 className={styles.heading}>Ship log</h2>
          <p className={styles.sub}>Live from your API — each card opens with a soft lift on hover.</p>
        </ScrollReveal>
        {loading && <LoadingSpinner />}
        {error && <p className={styles.error}>{error}</p>}
        {!loading && !error && projects.length === 0 && (
          <p className={styles.empty}>No projects yet. Seed the API or add them from /admin.</p>
        )}
        <div className={styles.grid}>
          {projects.map((p, i) => (
            <ScrollReveal key={p._id || p.title} delay={i * 0.06}>
              <motion.article
                className={styles.card}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <h3 className={styles.title}>{p.title}</h3>
                <p className={styles.desc}>{p.description}</p>
                <div className={styles.stack}>
                  {(p.techStack || []).map((t) => (
                    <motion.span key={t} className={styles.tag} whileHover={{ scale: 1.06 }} transition={{ duration: 0.2 }}>
                      {t}
                    </motion.span>
                  ))}
                </div>
                <div className={styles.links}>
                  {p.githubLink ? (
                    <a href={p.githubLink} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  ) : null}
                  {p.liveLink ? (
                    <a href={p.liveLink} target="_blank" rel="noreferrer">
                      Live demo
                    </a>
                  ) : null}
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
