
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  fetchMeta,
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
  fetchCertificates,
  uploadCertificates,
  deleteCertificate,
  fetchProfile,
  updateProfile,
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

const emptyProfile = {
  name: "",
  email: "",
  headline: "",
  bio: "",
  skills: "",
  social: {
    github: "",
    linkedin: "",
    twitter: "",
    portfolio: "",
  },
};

function isImageMime(m) {
  return /^image\//.test(m || "");
}

export default function Admin() {
  const [meta, setMeta] = useState({ adminWritesRequired: false });
  const [adminKeyInput, setAdminKeyInput] = useState("");
  const [activeTab, setActiveTab] = useState("projects");

  // Projects
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyProject);
  const [editingProjectId, setEditingProjectId] = useState(null);

  // Certificates
  const [certs, setCerts] = useState([]);
  const [certForm, setCertForm] = useState({
    title: "",
    issuer: "",
    date: "",
    description: "",
  });
  const fileRef = useRef(null);

  // Profile
  const [profile, setProfile] = useState(emptyProfile);

  // Status
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const loadAll = useCallback(async () => {
    try {
      const [p, c, prof] = await Promise.all([
        fetchProjects(),
        fetchCertificates(),
        fetchProfile(),
      ]);
      setProjects(Array.isArray(p) ? p : []);
      setCerts(Array.isArray(c) ? c : []);
      if (prof) {
        setProfile({
          ...emptyProfile,
          ...prof,
          skills: Array.isArray(prof.skills) ? prof.skills.join(", ") : prof.skills || "",
        });
      }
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
      const projectData = {
        title: form.title.trim(),
        description: form.description.trim(),
        techStack: form.techStack,
        githubLink: form.githubLink.trim(),
        liveLink: form.liveLink.trim(),
      };

      if (editingProjectId) {
        await updateProject(editingProjectId, projectData);
        setStatus("Project updated.");
      } else {
        await createProject(projectData);
        setStatus("Project created.");
      }

      setForm(emptyProject);
      setEditingProjectId(null);
      await loadAll();
    } catch (err) {
      const m = err?.response?.data?.message || err?.message || "Failed";
      setStatus(m);
    } finally {
      setBusy(false);
    }
  };

  const startEditProject = (p) => {
    setForm({
      title: p.title,
      description: p.description,
      techStack: Array.isArray(p.techStack) ? p.techStack.join(", ") : p.techStack || "",
      githubLink: p.githubLink || "",
      liveLink: p.liveLink || "",
    });
    setEditingProjectId(p._id);
    setActiveTab("projects");
  };

  const cancelEditProject = () => {
    setForm(emptyProject);
    setEditingProjectId(null);
  };

  const onUpload = async (files) => {
    const list = Array.from(files || []).filter(Boolean);
    if (!list.length) return;

    if (!certForm.title || !certForm.issuer) {
      setStatus("Please fill in title and issuer before uploading.");
      return;
    }

    setBusy(true);
    setStatus("");
    try {
      await uploadCertificates(list, certForm.title, certForm.issuer, certForm.date, certForm.description);
      setStatus("Certificates uploaded.");
      if (fileRef.current) fileRef.current.value = "";
      setCertForm({ title: "", issuer: "", date: "", description: "" });
      await loadAll();
    } catch (err) {
      const m = err?.response?.data?.message || err?.message || "Upload failed";
      setStatus(m);
    } finally {
      setBusy(false);
    }
  };

  const onDeleteCert = async (id) => {
    if (!window.confirm("Delete this certificate?")) return;
    setBusy(true);
    try {
      await deleteCertificate(id);
      setStatus("Certificate deleted.");
      await loadAll();
    } catch (err) {
      setStatus(err?.response?.data?.message || "Delete failed");
    } finally {
      setBusy(false);
    }
  };

  const onProfileSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setStatus("");
    try {
      const skills = profile.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      await updateProfile({
        name: profile.name.trim(),
        email: profile.email.trim(),
        headline: profile.headline.trim(),
        bio: profile.bio.trim(),
        skills,
        social: profile.social,
      });

      setStatus("Profile updated successfully.");
      await loadAll();
    } catch (err) {
      const m = err?.response?.data?.message || err?.message || "Failed to update profile";
      setStatus(m);
    } finally {
      setBusy(false);
    }
  };

  const apiOrigin = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

  return (
    <div className={styles.page}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h2 className={styles.sidebarTitle}>Admin Panel</h2>
        </div>
        <nav className={styles.sidebarNav}>
          <button
            className={`${styles.navBtn} ${activeTab === "projects" ? styles.active : ""}`}
            onClick={() => setActiveTab("projects")}
          >
            📁 Projects
          </button>
          <button
            className={`${styles.navBtn} ${activeTab === "certificates" ? styles.active : ""}`}
            onClick={() => setActiveTab("certificates")}
          >
            🏆 Certificates
          </button>
          <button
            className={`${styles.navBtn} ${activeTab === "profile" ? styles.active : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            👤 Profile
          </button>
          {meta.adminWritesRequired && (
            <button
              className={`${styles.navBtn} ${activeTab === "security" ? styles.active : ""}`}
              onClick={() => setActiveTab("security")}
            >
              🔐 Security
            </button>
          )}
        </nav>
        <div className={styles.sidebarFooter}>
          <Link className={styles.backLink} to="/">
            ← Back to site
          </Link>
        </div>
      </aside>

      <main className={styles.main}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.pageTitle}>Portfolio Management</h1>
            <p className={styles.apiInfo}>
              API: <code>{apiOrigin}</code>
            </p>
          </div>
        </header>

        {status && (
          <div className={styles.statusBox} role="status">
            <p className={styles.statusText}>{status}</p>
          </div>
        )}

        {activeTab === "projects" && (
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Projects</h2>
              <p className={styles.sectionDesc}>Add, edit, or remove projects from your portfolio.</p>
            </div>

            <form className={styles.form} onSubmit={onProjectSubmit}>
              <div className={styles.formGrid}>
                <label className={styles.label}>
                  <span>Project Title *</span>
                  <input
                    className={styles.input}
                    value={form.title}
                    onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                    placeholder="My Awesome Project"
                    required
                  />
                </label>
                <label className={styles.label}>
                  <span>Description *</span>
                  <textarea
                    className={styles.textarea}
                    value={form.description}
                    onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                    placeholder="Describe your project..."
                    required
                    rows={4}
                  />
                </label>
                <label className={styles.label}>
                  <span>Tech Stack (comma-separated)</span>
                  <input
                    className={styles.input}
                    value={form.techStack}
                    onChange={(e) => setForm((f) => ({ ...f, techStack: e.target.value }))}
                    placeholder="React, Node.js, MongoDB"
                  />
                </label>
                <div className={styles.formRow}>
                  <label className={styles.label}>
                    <span>GitHub URL</span>
                    <input
                      className={styles.input}
                      value={form.githubLink}
                      onChange={(e) => setForm((f) => ({ ...f, githubLink: e.target.value }))}
                      placeholder="https://github.com/..."
                    />
                  </label>
                  <label className={styles.label}>
                    <span>Live Demo URL</span>
                    <input
                      className={styles.input}
                      value={form.liveLink}
                      onChange={(e) => setForm((f) => ({ ...f, liveLink: e.target.value }))}
                      placeholder="https://..."
                    />
                  </label>
                </div>
              </div>
              <div className={styles.formActions}>
                <button type="submit" className={styles.btnPrimary} disabled={busy}>
                  {busy ? "Saving…" : editingProjectId ? "Update Project" : "Add Project"}
                </button>
                {editingProjectId && (
                  <button
                    type="button"
                    className={styles.btnSecondary}
                    onClick={cancelEditProject}
                    disabled={busy}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className={styles.listContainer}>
              <h3 className={styles.listTitle}>Your Projects ({projects.length})</h3>
              <ul className={styles.list}>
                {projects.length === 0 ? (
                  <li className={styles.emptyState}>No projects yet. Add one above!</li>
                ) : (
                  projects.map((p) => (
                    <li key={p._id} className={styles.listItem}>
                      <div className={styles.listContent}>
                        <h4 className={styles.itemTitle}>{p.title}</h4>
                        <p className={styles.itemDesc}>{p.description?.slice(0, 100)}</p>
                        {p.techStack?.length > 0 && (
                          <div className={styles.tags}>
                            {(Array.isArray(p.techStack) ? p.techStack : p.techStack.split(", ")).map((tag) => (
                              <span key={tag} className={styles.tag}>{tag}</span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className={styles.itemActions}>
                        <button
                          className={styles.btnEdit}
                          onClick={() => startEditProject(p)}
                          disabled={busy}
                        >
                          Edit
                        </button>
                        <button
                          className={styles.btnDelete}
                          disabled={busy}
                          onClick={async () => {
                            if (!window.confirm(`Delete "${p.title}"?`)) return;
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
                      </div>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </section>
        )}

        {activeTab === "certificates" && (
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Certificates & Achievements</h2>
              <p className={styles.sectionDesc}>Upload certificate images or PDFs with metadata.</p>
            </div>

            <form className={styles.form} onSubmit={(e) => { e.preventDefault(); }}>
              <div className={styles.formGrid}>
                <label className={styles.label}>
                  <span>Certificate Title *</span>
                  <input
                    className={styles.input}
                    value={certForm.title}
                    onChange={(e) => setCertForm((f) => ({ ...f, title: e.target.value }))}
                    placeholder="e.g., AWS Solutions Architect"
                    required
                  />
                </label>
                <label className={styles.label}>
                  <span>Issuer *</span>
                  <input
                    className={styles.input}
                    value={certForm.issuer}
                    onChange={(e) => setCertForm((f) => ({ ...f, issuer: e.target.value }))}
                    placeholder="e.g., Amazon Web Services"
                    required
                  />
                </label>
                <label className={styles.label}>
                  <span>Date</span>
                  <input
                    className={styles.input}
                    type="date"
                    value={certForm.date}
                    onChange={(e) => setCertForm((f) => ({ ...f, date: e.target.value }))}
                  />
                </label>
                <label className={styles.label}>
                  <span>Description</span>
                  <textarea
                    className={styles.textarea}
                    value={certForm.description}
                    onChange={(e) => setCertForm((f) => ({ ...f, description: e.target.value }))}
                    placeholder="Optional description..."
                    rows={2}
                  />
                </label>
              </div>

              <label className={styles.fileLabel}>
                <span className={styles.fileLabelText}>Upload Certificate Files *</span>
                <input
                  ref={fileRef}
                  type="file"
                  multiple
                  accept=".pdf,.png,.jpg,.jpeg,.webp,.gif,application/pdf,image/*"
                  onChange={(e) => onUpload(e.target.files)}
                  className={styles.fileInput}
                />
              </label>
            </form>

            <div className={styles.certGrid}>
              {certs.length === 0 ? (
                <p className={styles.emptyState}>No certificates yet. Upload one above!</p>
              ) : (
                certs.map((c) => {
                  const url = fileUrlForCertificate(c);
                  const img = isImageMime(c.mimeType);
                  return (
                    <div key={c._id} className={styles.certCard}>
                      <a href={url} target="_blank" rel="noreferrer" className={styles.certLink}>
                        {img ? <img src={url} alt={c.title} className={styles.certImg} /> : <span className={styles.pdf}>📄 PDF</span>}
                      </a>
                      <div className={styles.certInfo}>
                        <h4 className={styles.certTitle}>{c.title || c.originalName}</h4>
                        <p className={styles.certIssuer}>{c.issuer}</p>
                        <button
                          className={styles.btnDelete}
                          onClick={() => onDeleteCert(c._id)}
                          disabled={busy}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        )}

        {activeTab === "profile" && (
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Your Profile</h2>
              <p className={styles.sectionDesc}>Update your personal and professional information.</p>
            </div>

            <form className={styles.form} onSubmit={onProfileSubmit}>
              <div className={styles.formGrid}>
                <label className={styles.label}>
                  <span>Full Name *</span>
                  <input
                    className={styles.input}
                    value={profile.name}
                    onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Your name"
                    required
                  />
                </label>
                <label className={styles.label}>
                  <span>Email *</span>
                  <input
                    className={styles.input}
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                    placeholder="your@email.com"
                    required
                  />
                </label>
                <label className={styles.label}>
                  <span>Headline</span>
                  <input
                    className={styles.input}
                    value={profile.headline}
                    onChange={(e) => setProfile((p) => ({ ...p, headline: e.target.value }))}
                    placeholder="e.g., Full-stack Developer"
                  />
                </label>
                <label className={styles.label}>
                  <span>Bio</span>
                  <textarea
                    className={styles.textarea}
                    value={profile.bio}
                    onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
                    placeholder="Tell us about yourself..."
                    rows={4}
                  />
                </label>
                <label className={styles.label}>
                  <span>Skills (comma-separated)</span>
                  <input
                    className={styles.input}
                    value={profile.skills}
                    onChange={(e) => setProfile((p) => ({ ...p, skills: e.target.value }))}
                    placeholder="React, JavaScript, Node.js..."
                  />
                </label>
              </div>

              <div className={styles.socialSection}>
                <h3 className={styles.sectionSubtitle}>Social Links</h3>
                <div className={styles.formGrid}>
                  <label className={styles.label}>
                    <span>GitHub</span>
                    <input
                      className={styles.input}
                      value={profile.social.github}
                      onChange={(e) => setProfile((p) => ({ ...p, social: { ...p.social, github: e.target.value } }))}
                      placeholder="https://github.com/username"
                    />
                  </label>
                  <label className={styles.label}>
                    <span>LinkedIn</span>
                    <input
                      className={styles.input}
                      value={profile.social.linkedin}
                      onChange={(e) => setProfile((p) => ({ ...p, social: { ...p.social, linkedin: e.target.value } }))}
                      placeholder="https://linkedin.com/in/username"
                    />
                  </label>
                  <label className={styles.label}>
                    <span>Twitter</span>
                    <input
                      className={styles.input}
                      value={profile.social.twitter}
                      onChange={(e) => setProfile((p) => ({ ...p, social: { ...p.social, twitter: e.target.value } }))}
                      placeholder="https://twitter.com/username"
                    />
                  </label>
                  <label className={styles.label}>
                    <span>Portfolio</span>
                    <input
                      className={styles.input}
                      value={profile.social.portfolio}
                      onChange={(e) => setProfile((p) => ({ ...p, social: { ...p.social, portfolio: e.target.value } }))}
                      placeholder="https://your-portfolio.com"
                    />
                  </label>
                </div>
              </div>

              <div className={styles.formActions}>
                <button type="submit" className={styles.btnPrimary} disabled={busy}>
                  {busy ? "Saving…" : "Save Profile"}
                </button>
              </div>
            </form>
          </section>
        )}

        {activeTab === "security" && meta.adminWritesRequired && (
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Security</h2>
              <p className={styles.sectionDesc}>Manage admin authentication.</p>
            </div>

            <div className={styles.securityCard}>
              <h3 className={styles.cardTitle}>Admin Key</h3>
              <p className={styles.cardDesc}>
                Server requires an admin key for write operations. Paste your key below to authenticate this session.
              </p>
              <div className={styles.keyInput}>
                <input
                  type="password"
                  className={styles.input}
                  placeholder="Paste your admin key here"
                  value={adminKeyInput}
                  onChange={(e) => setAdminKeyInput(e.target.value)}
                  autoComplete="off"
                />
                <button type="button" className={styles.btnPrimary} onClick={saveKey}>
                  Authenticate
                </button>
              </div>
              {getAdminHeaders()["X-Admin-Key"] ? (
                <p className={styles.success}>✓ Admin key is active for this session.</p>
              ) : (
                <p className={styles.info}>No admin key set. You will not be able to make changes.</p>
              )}
            </div>
          </section>
        )}

        {!meta.adminWritesRequired && (
          <div className={styles.infoBox}>
            <strong>Development Mode:</strong> Server has no admin key set, so all writes are open.
            For production, set the <code>ADMIN_API_KEY</code> environment variable on your server.
          </div>
        )}
      </main>
    </div>
  );
}
