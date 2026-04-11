import fs from "fs/promises";
import path from "path";
import Certificate from "../models/Certificate.js";
import { certificatesDir } from "../middleware/certificateUpload.js";

export async function getCertificates(_req, res) {
  try {
    const rows = await Certificate.find().sort({ createdAt: -1 }).lean();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to fetch certificates" });
  }
}

export async function createCertificates(req, res) {
  try {
    const files = req.files || [];
    if (!files.length) {
      return res.status(400).json({ message: "No files uploaded" });
    }
    const created = await Promise.all(
      files.map((f) =>
        Certificate.create({
          originalName: f.originalname,
          storedFileName: f.filename,
          mimeType: f.mimetype,
          size: f.size,
          relativePath: `/uploads/certificates/${f.filename}`,
        })
      )
    );
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to save certificates" });
  }
}

export async function deleteCertificate(req, res) {
  try {
    const doc = await Certificate.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Not found" });
    const abs = path.join(certificatesDir, doc.storedFileName);
    await fs.unlink(abs).catch(() => {});
    await doc.deleteOne();
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to delete" });
  }
}
