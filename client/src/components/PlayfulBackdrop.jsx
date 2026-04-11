import { motion } from "framer-motion";
import styles from "./PlayfulBackdrop.module.css";

const blobs = [
  { c: "var(--blob-a)", x: "-12%", y: "-8%", s: 1.1, d: 14 },
  { c: "var(--blob-b)", x: "72%", y: "6%", s: 0.95, d: 18 },
  { c: "var(--blob-c)", x: "8%", y: "58%", s: 1, d: 16 },
  { c: "var(--blob-d)", x: "58%", y: "62%", s: 0.85, d: 20 },
];

export default function PlayfulBackdrop() {
  return (
    <div className={styles.wrap} aria-hidden>
      {blobs.map((b, i) => (
        <motion.span
          key={i}
          className={styles.blob}
          style={{ background: b.c, left: b.x, top: b.y, scale: b.s }}
          animate={{
            x: [0, 18, -12, 0],
            y: [0, -14, 10, 0],
            rotate: [0, 8, -6, 0],
          }}
          transition={{
            duration: b.d,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.7,
          }}
        />
      ))}
      <div className={styles.grid} />
    </div>
  );
}
