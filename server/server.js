import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import multer from "multer";
import portfinder from "portfinder";
import { connectDB } from "./config/db.js";
import { seedInitialData } from "./config/seed.js";
import projectRoutes from "./routes/projectRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import certificateRoutes from "./routes/certificateRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import experienceRoutes from "./routes/experienceRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;
const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";

function buildAllowedOrigins() {
  const origins = new Set([
    clientUrl,
    // Vite default and fallback ports
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    // Client2 Vite ports (8080-8090 range for fallbacks)
    "http://localhost:8080",
    "http://localhost:8081",
    "http://localhost:8082",
    "http://localhost:8083",
    "http://localhost:8084",
    "http://localhost:8085",
    "http://127.0.0.1:8080",
    "http://127.0.0.1:8081",
    "http://127.0.0.1:8082",
    "http://127.0.0.1:8083",
  ]);
  (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .forEach((o) => origins.add(o));
  return origins;
}

const allowedOrigins = buildAllowedOrigins();

app.use(
  cors({
    origin(origin, cb) {
      if (!origin) return cb(null, true);
      if (allowedOrigins.has(origin)) return cb(null, true);
      if (origin.startsWith("http://localhost:") || origin.startsWith("http://127.0.0.1:")) {
        return cb(null, true);
      }
      return cb(null, false);
    },
    credentials: true,
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/meta", (_req, res) => {
  res.json({
    adminWritesRequired: Boolean(process.env.ADMIN_API_KEY),
  });
});

app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/experiences", experienceRoutes);
app.use("/api/resumes", resumeRoutes);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ message: err.message || "Upload error" });
  }
  if (err && typeof err.message === "string" && err.message.includes("Only PDF")) {
    return res.status(400).json({ message: err.message });
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

async function start() {
  await connectDB();
  await seedInitialData();
  const availablePort = await portfinder.getPortPromise({ port: PORT });
  app.listen(availablePort, () => {
    if (availablePort !== Number(PORT)) {
      console.log(
        `Port ${PORT} was busy. Server listening on http://localhost:${availablePort}`
      );
    } else {
      console.log(`Server listening on http://localhost:${availablePort}`);
    }
  });
}

start().catch((e) => {
  console.error(e);
  process.exit(1);
});
