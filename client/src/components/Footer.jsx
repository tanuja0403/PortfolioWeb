import { profile } from "../data/siteContent";
import styles from "./Footer.module.css";

export default function Footer({ compact }) {
  const year = new Date().getFullYear();
  return (
    <footer className={`${styles.footer} ${compact ? styles.compact : ""}`}>
      <div className={styles.inner}>
        <div className={styles.links}>
          <a href={profile.social.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
        <p className={styles.copy}>
          © {year} {profile.name} · built like a tiny theme park
        </p>
      </div>
    </footer>
  );
}
