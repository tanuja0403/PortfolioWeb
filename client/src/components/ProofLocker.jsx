import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { fetchCertificates, fileUrlForCertificate } from "../services/api";
import LoadingSpinner from "./LoadingSpinner";
import styles from "./ProofLocker.module.css";

function isImageMime(m) {
  return /^image\//.test(m || "");
}

export default function ProofLocker() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState({ type: "", text: "" });

  const load = useCallback(async () => {
    setLoading(true);
    setMsg({ type: "", text: "" });
    try {
      const data = await fetchCertificates();
      setItems(Array.isArray(data) ? data : []);
    } catch {
      setMsg({ type: "err", text: "Could not load proofs. Is the API running and VITE_API_URL correct?" });
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <section id="proofs" className={styles.section}>
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <p className={styles.kicker}>Evidence locker</p>
          <h2 className={styles.heading}>Certificates & proof</h2>
          <p className={styles.sub}>
            Files are stored on your server and listed here for visitors. Upload or remove them from the admin
            page (keeps your deployed site tidy and secure).
          </p>
          <Link className={styles.adminLink} to="/admin">
            Manage proofs & projects →
          </Link>
        </motion.div>

        {msg.text ? (
          <p className={msg.type === "err" ? styles.bad : styles.ok} role="status">
            {msg.text}
          </p>
        ) : null}

        {loading ? <LoadingSpinner /> : null}

        {!loading && (
          <ul className={styles.grid}>
            <AnimatePresence mode="popLayout">
              {items.map((c, i) => {
                const url = fileUrlForCertificate(c);
                const img = isImageMime(c.mimeType);
                return (
                  <motion.li
                    key={c._id}
                    layout
                    initial={{ opacity: 0, scale: 0.92, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    whileHover={{ y: -6, transition: { type: "spring", stiffness: 400, damping: 22 } }}
                    transition={{ type: "spring", stiffness: 320, damping: 24, delay: i * 0.04 }}
                    className={styles.card}
                  >
                    <a className={styles.thumb} href={url} target="_blank" rel="noreferrer">
                      {img ? (
                        <img src={url} alt="" className={styles.thumbImg} loading="lazy" />
                      ) : (
                        <span className={styles.pdf}>PDF</span>
                      )}
                    </a>
                    <div className={styles.meta}>
                      <p className={styles.name} title={c.originalName}>
                        {c.originalName}
                      </p>
                      <div className={styles.row}>
                        <a href={url} target="_blank" rel="noreferrer" className={styles.open}>
                          Open
                        </a>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        )}

        {!loading && items.length === 0 ? (
          <p className={styles.empty}>Nothing here yet — add files from /admin after you deploy.</p>
        ) : null}
      </div>
    </section>
  );
}
