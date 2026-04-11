import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  fetchMeta,
  fetchProjects,
  createProject,
  deleteProject,
  fetchCertificates,
  uploadCertificates,
  deleteCertificate,
  fileUrlForCertificate,
  setStoredAdminKey,
  getAdminHeaders,
} from "../services/api";
import styles from "./Admin.module.css";

const emptyProject = {
  title: "",
  description: "",
  techStack: "",
  githubLink: "",
  liveLink: "",
};

function isImageMime(m) {
  return /^image\//.test(m || "");
}

export default function Admin() {
  const [meta, setMeta] = useState({ adminWritesRequired: false });
  const [adminKeyInput, setAdminKeyInput] = useState("");
  const [projects, setProjects] = useState([]);
  const [certs, setCerts] = useState([]);
  const [form, setForm] = useState(emptyProject);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);

  const loadAll = useCallback(async () => {
    try {
      const [p, c] = await Promise.all([fetchProjects(), fetchCertificates()]);
      setProjects(Array.isArray(p) ? p : []);
      setCerts(Array.isArray(c) ? c : []);
    } catch {
      setStatus("Could not load data. Check VITE_API_URL and that the server is running.");
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const m = await fetchMeta();
        setMeta(m);
      } catch {
        setMeta({ adminWritesRequired: false });
      }
    })();
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const saveKey = () => {
    setStoredAdminKey(adminKeyInput.trim());
    setStatus("Admin key saved in this browser session.");
    loadAll();
  };

  const onProjectSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setStatus("");
    try {
      await createProject({
        title: form.title.trim(),
        description: form.description.trim(),
        techStack: form.techStack,
        githubLink: form.githubLink.trim(),
        liveLink: form.liveLink.trim(),
      });
      setForm(emptyProject);
      setStatus("Project created.");
      await loadAll();
    } catch (err) {
      const m = err?.response?.data?.message || err?.message || "Failed";
      setStatus(m);
    } finally {
      setBusy(false);
    }
  };

  const onUpload = async (files) => {
    const list = Array.from(files || []).filter(Boolean);
    if (!list.length) return;
    setBusy(true);
    setStatus("");
    try {
      await uploadCertificates(list);
      setStatus("Certificates uploaded.");
      if (fileRef.current) fileRef.current.value = "";
      await loadAll();
    } catch (err) {
      const m = err?.response?.data?.message || err?.message || "Upload failed";
      setStatus(m);
    } finally {
      setBusy(false);
    }
  };

  const apiOrigin = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <div>
          <p className={styles.kicker}>Backend content</p>
          <h1 className={styles.title}>Portfolio admin</h1>
          <p className={styles.lead}>
            Add projects and certificate files here. The public site reads them live from{" "}
            <code className={styles.code}>{apiOrigin}</code> — set the same URL in{" "}
            <code className={styles.code}>client/.env</code> as <code className={styles.code}>VITE_API_URL</code> when
            you deploy.
          </p>
        </div>
        <Link className={styles.homeLink} to="/">
          ← Back to site
        </Link>
      </header>

      {meta.adminWritesRequired ? (
        <section className={styles.card}>
          <h2 className={styles.h2}>Admin key</h2>
          <p className={styles.p}>
            Server has <code className={styles.code}>ADMIN_API_KEY</code> set. Paste the same secret here so this
            browser can create or delete content. It is stored only in <code className={styles.code}>sessionStorage</code>
            .
          </p>
          <div className={styles.row}>
            <input
              type="password"
              className={styles.input}
              placeholder="Admin key"
              value={adminKeyInput}
              onChange={(e) => setAdminKeyInput(e.target.value)}
              autoComplete="off"
            />
            <button type="button" className={styles.btn} onClick={saveKey}>
              Save key
            </button>
          </div>
          {getAdminHeaders()["X-Admin-Key"] ? (
            <p className={styles.ok}>Key is set for this session.</p>
          ) : null}
        </section>
      ) : (
        <p className={styles.note}>
          <strong>Dev mode:</strong> <code className={styles.code}>ADMIN_API_KEY</code> is not set on the server, so
          writes are open. For production, set <code className={styles.code}>ADMIN_API_KEY</code> in your host&apos;s
          environment.
        </p>
      )}

      {status ? (
        <p className={styles.status} role="status">
          {status}
        </p>
      ) : null}

      <section className={styles.card}>
        <h2 className={styles.h2}>Projects</h2>
        <form className={styles.form} onSubmit={onProjectSubmit}>
          <label className={styles.label}>
            Title
            <input
              className={styles.input}
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              required
            />
          </label>
          <label className={styles.label}>
            Description
            <textarea
              className={styles.textarea}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              required
              rows={4}
            />
          </label>
          <label className={styles.label}>
            Tech stack (comma-separated)
            <input
              className={styles.input}
              value={form.techStack}
              onChange={(e) => setForm((f) => ({ ...f, techStack: e.target.value }))}
              placeholder="React, Node.js, MongoDB"
            />
          </label>
          <label className={styles.label}>
            GitHub URL
            <input
              className={styles.input}
              value={form.githubLink}
              onChange={(e) => setForm((f) => ({ ...f, githubLink: e.target.value }))}
            />
          </label>
          <label className={styles.label}>
            Live demo URL
            <input
              className={styles.input}
              value={form.liveLink}
              onChange={(e) => setForm((f) => ({ ...f, liveLink: e.target.value }))}
            />
          </label>
          <button type="submit" className={styles.btnPrimary} disabled={busy}>
            {busy ? "Saving…" : "Add project"}
          </button>
        </form>

        <ul className={styles.list}>
          {projects.map((p) => (
            <li key={p._id} className={styles.listItem}>
              <div>
                <strong>{p.title}</strong>
                <p className={styles.muted}>{p.description?.slice(0, 120)}…</p>
              </div>
              <button
                type="button"
                className={styles.btnDanger}
                disabled={busy}
                onClick={async () => {
                  if (!window.confirm(`Delete “${p.title}”?`)) return;
                  setBusy(true);
                  try {
                    await deleteProject(p._id);
                    await loadAll();
                    setStatus("Project deleted.");
                  } catch (err) {
                    setStatus(err?.response?.data?.message || "Delete failed");
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.card}>
        <h2 className={styles.h2}>Certificates & proof files</h2>
        <p className={styles.p}>PDF or images, up to ~12MB each. Files are served from your API under /uploads/…</p>
        <input
          ref={fileRef}
          type="file"
          multiple
          accept=".pdf,.png,.jpg,.jpeg,.webp,.gif,application/pdf,image/*"
          onChange={(e) => onUpload(e.target.files)}
        />
        <ul className={styles.certGrid}>
          {certs.map((c) => {
            const url = fileUrlForCertificate(c);
            const img = isImageMime(c.mimeType);
            return (
              <li key={c._id} className={styles.cert}>
                <a href={url} target="_blank" rel="noreferrer" className={styles.certThumb}>
                  {img ? <img src={url} alt="" /> : <span className={styles.pdf}>PDF</span>}
                </a>
                <span className={styles.certName}>{c.originalName}</span>
                <button
                  type="button"
                  className={styles.btnDanger}
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    try {
                      await deleteCertificate(c._id);
                      await loadAll();
                      setStatus("File removed.");
                    } catch (err) {
                      setStatus(err?.response?.data?.message || "Delete failed");
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  Remove
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
