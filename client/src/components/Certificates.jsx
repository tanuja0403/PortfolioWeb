import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchCertificates, fileUrlForCertificate } from "../services/api";
import ScrollReveal from "./ScrollReveal";
import LoadingSpinner from "./LoadingSpinner";
import styles from "./Certificates.module.css";

export default function Certificates() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchCertificates();
        if (!cancelled) setCertificates(Array.isArray(data) ? data : []);
      } catch (e) {
        if (!cancelled) setError("Could not load certificates. Is the API running?");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="certificates" className={styles.section}>
      <div className={styles.inner}>
        <ScrollReveal>
          <p className={styles.kicker}>Credentials</p>
          <h2 className={styles.heading}>Certificates & Achievements</h2>
          <p className={styles.sub}>Professional certifications and credentials that showcase my expertise and commitment to continuous learning.</p>
        </ScrollReveal>
        {loading && <LoadingSpinner />}
        {error && <p className={styles.error}>{error}</p>}
        {!loading && !error && certificates.length === 0 && (
          <p className={styles.empty}>No certificates yet. Add them from the admin dashboard.</p>
        )}
        <div className={styles.grid}>
          {certificates.map((cert, i) => (
            <ScrollReveal key={cert._id || cert.title} delay={i * 0.06}>
              <motion.article
                className={styles.card}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className={styles.imageWrapper}>
                  <img
                    src={fileUrlForCertificate(cert)}
                    alt={cert.title}
                    className={styles.image}
                    loading="lazy"
                  />
                </div>
                <div className={styles.content}>
                  <h3 className={styles.title}>{cert.title}</h3>
                  <p className={styles.issuer}>{cert.issuer}</p>
                  {cert.date && (
                    <p className={styles.date}>
                      {new Date(cert.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                      })}
                    </p>
                  )}
                  {cert.description && (
                    <p className={styles.desc}>{cert.description}</p>
                  )}
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
