import { useState } from "react";
import { motion } from "framer-motion";
import { sendContact } from "../services/api";
import ScrollReveal from "./ScrollReveal";
import styles from "./Contact.module.css";

const initial = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: "", text: "" });
    try {
      await sendContact(form);
      setStatus({ type: "ok", text: "Thank you — your message was saved. I will get back to you soon." });
      setForm(initial);
    } catch {
      setStatus({ type: "err", text: "Something went wrong. Check that the server is running and try again." });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.inner}>
        <ScrollReveal>
          <p className={styles.kicker}>Contact</p>
          <h2 className={styles.heading}>Say hi</h2>
          <p className={styles.sub}>A short note is enough — I read everything.</p>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <motion.form
            className={styles.form}
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <label className={styles.field}>
              <span>Name</span>
              <input name="name" value={form.name} onChange={onChange} required autoComplete="name" />
            </label>
            <label className={styles.field}>
              <span>Email</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                required
                autoComplete="email"
              />
            </label>
            <label className={styles.field}>
              <span>Message</span>
              <textarea name="message" value={form.message} onChange={onChange} required rows={5} />
            </label>
            <motion.button
              type="submit"
              className={styles.submit}
              disabled={sending}
              whileHover={{ scale: sending ? 1 : 1.02, y: -2 }}
              whileTap={{ scale: sending ? 1 : 0.98 }}
            >
              {sending ? "Sending…" : "Send message"}
            </motion.button>
            {status.text ? (
              <p className={status.type === "ok" ? styles.success : styles.error} role="status">
                {status.text}
              </p>
            ) : null}
          </motion.form>
        </ScrollReveal>
      </div>
    </section>
  );
}
