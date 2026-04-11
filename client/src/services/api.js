import axios from "axios";

const baseURL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

export const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

const ADMIN_STORAGE_KEY = "portfolio_admin_key";

export function getAdminHeaders() {
  if (typeof sessionStorage === "undefined") return {};
  const k = sessionStorage.getItem(ADMIN_STORAGE_KEY);
  return k ? { "X-Admin-Key": k } : {};
}

export function setStoredAdminKey(key) {
  if (typeof sessionStorage === "undefined") return;
  if (key) sessionStorage.setItem(ADMIN_STORAGE_KEY, key);
  else sessionStorage.removeItem(ADMIN_STORAGE_KEY);
}

export function fileUrlForCertificate(cert) {
  if (!cert?.relativePath) return "#";
  return `${baseURL}${cert.relativePath}`;
}

export async function fetchMeta() {
  const { data } = await api.get("/api/meta");
  return data;
}

export async function fetchProjects() {
  const { data } = await api.get("/api/projects");
  return data;
}

export async function createProject(payload) {
  const { data } = await api.post("/api/projects", payload, { headers: getAdminHeaders() });
  return data;
}

export async function deleteProject(id) {
  const { data } = await api.delete(`/api/projects/${id}`, { headers: getAdminHeaders() });
  return data;
}

export async function sendContact(payload) {
  const { data } = await api.post("/api/contact", payload);
  return data;
}

export async function fetchCertificates() {
  const { data } = await api.get("/api/certificates");
  return data;
}

export async function uploadCertificates(files) {
  const fd = new FormData();
  for (const f of files) fd.append("files", f);
  const { data } = await axios.post(`${baseURL}/api/certificates`, fd, {
    timeout: 120000,
    maxBodyLength: Infinity,
    maxContentLength: Infinity,
    headers: getAdminHeaders(),
  });
  return data;
}

export async function deleteCertificate(id) {
  const { data } = await api.delete(`/api/certificates/${id}`, { headers: getAdminHeaders() });
  return data;
}
