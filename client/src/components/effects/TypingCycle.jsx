import { useEffect, useRef, useState } from "react";
import styles from "./TypingCycle.module.css";

export default function TypingCycle({ phrases, className = "", typingMs = 40, pauseMs = 2600 }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const tRef = useRef(null);

  useEffect(() => {
    if (!phrases?.length) return;
    const phrase = phrases[index % phrases.length];
    let i = 0;
    setText("");

    const clear = () => {
      if (tRef.current) {
        clearTimeout(tRef.current);
        tRef.current = null;
      }
    };

    const step = () => {
      i += 1;
      setText(phrase.slice(0, i));
      if (i < phrase.length) {
        tRef.current = setTimeout(step, typingMs);
      } else {
        tRef.current = setTimeout(() => setIndex((x) => x + 1), pauseMs);
      }
    };

    tRef.current = setTimeout(step, typingMs);
    return clear;
  }, [index, phrases, typingMs, pauseMs]);

  if (!phrases?.length) return null;

  return (
    <p className={`${styles.line} ${className}`} aria-live="polite">
      <span className={styles.text}>{text}</span>
      <span className={styles.caret} aria-hidden />
    </p>
  );
}
