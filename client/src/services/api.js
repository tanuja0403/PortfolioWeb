import axios from "axios";

const apiURL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");
const baseURL = apiURL.endsWith("/api") ? apiURL.substring(0, apiURL.length - 4) : apiURL;

export const api = axios.create({
  baseURL: apiURL,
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
  const { data } = await api.get("/meta");
  return data;
}

export async function fetchProjects() {
  const { data } = await api.get("/projects");
  return data;
}

export async function createProject(payload) {
  const { data } = await api.post("/projects", payload, { headers: getAdminHeaders() });
  return data;
}

export async function updateProject(id, payload) {
  const { data } = await api.patch(`/projects/${id}`, payload, { headers: getAdminHeaders() });
  return data;
}

export async function deleteProject(id) {
  const { data } = await api.delete(`/projects/${id}`, { headers: getAdminHeaders() });
  return data;
}

export async function sendContact(payload) {
  const { data } = await api.post("/contact", payload);
  return data;
}

export async function fetchCertificates() {
  const { data } = await api.get("/certificates");
  return data;
}

export async function uploadCertificates(files, title, issuer, date, description) {
  const fd = new FormData();
  for (const f of files) fd.append("files", f);
  fd.append("title", title);
  fd.append("issuer", issuer);
  if (date) fd.append("date", date);
  if (description) fd.append("description", description);
  
  const { data } = await axios.post(`${apiURL}/certificates`, fd, {
    timeout: 120000,
    maxBodyLength: Infinity,
    maxContentLength: Infinity,
    headers: getAdminHeaders(),
  });
  return data;
}

export async function updateCertificate(id, payload) {
  const { data } = await api.patch(`/certificates/${id}`, payload, { headers: getAdminHeaders() });
  return data;
}

export async function deleteCertificate(id) {
  const { data } = await api.delete(`/certificates/${id}`, { headers: getAdminHeaders() });
  return data;
}

export async function fetchProfile() {
  const { data } = await api.get("/profile");
  return data;
}

export async function updateProfile(payload) {
  const { data } = await api.patch("/profile", payload, { headers: getAdminHeaders() });
  return data;
}

