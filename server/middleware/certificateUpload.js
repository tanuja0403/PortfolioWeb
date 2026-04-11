import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const certificatesDir = path.join(__dirname, "../uploads/certificates");

fs.mkdirSync(certificatesDir, { recursive: true });

const allowedMimes = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, certificatesDir),
  filename: (_req, file, cb) => {
    const safe = file.originalname.replace(/[^\w.\-]+/g, "_").slice(0, 120);
    cb(null, `${Date.now()}-${safe}`);
  },
});

function fileFilter(_req, file, cb) {
  if (allowedMimes.has(file.mimetype)) cb(null, true);
  else cb(new Error("Only PDF or image files (JPEG, PNG, WebP, GIF) are allowed."));
}

export const uploadCertificates = multer({
  storage,
  fileFilter,
  limits: { fileSize: 12 * 1024 * 1024, files: 20 },
});
