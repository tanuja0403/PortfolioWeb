import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import styles from "./CursorGlow.module.css";

export default function CursorGlow() {
  const reduce = useReducedMotion();
  const [pos, setPos] = useState({ x: 50, y: 40 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setPos({ x, y });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce]);

  if (reduce) return null;

  return (
    <div
      className={styles.glow}
      style={{
        "--gx": `${pos.x}%`,
        "--gy": `${pos.y}%`,
      }}
      aria-hidden
    />
  );
}
