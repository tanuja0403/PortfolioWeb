import fs from "fs/promises";
import path from "path";
import Resume from "../models/Resume.js";
import { resumesDir } from "../middleware/resumeUpload.js";

export async function getResumes(_req, res) {
  try {
    const rows = await Resume.find().sort({ createdAt: -1 }).lean();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to fetch resumes" });
  }
}

export async function createResumes(req, res) {
  try {
    const { title, description } = req.body;
    const files = req.files || [];

    if (!files.length) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    if (!title) {
      return res.status(400).json({ message: "title is required" });
    }

    const created = await Promise.all(
      files.map((f) =>
        Resume.create({
          title,
          description: description || "",
          originalName: f.originalname,
          storedFileName: f.filename,
          mimeType: f.mimetype,
          size: f.size,
          relativePath: `/uploads/resumes/${f.filename}`,
          isActive: false,
        })
      )
    );
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to save resumes" });
  }
}

export async function updateResume(req, res) {
  try {
    const { title, description, isActive } = req.body;
    const updates = {};
    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (isActive !== undefined) updates.isActive = isActive;

    const doc = await Resume.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!doc) return res.status(404).json({ message: "Resume not found" });
    res.json(doc);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to update resume" });
  }
}

export async function deleteResume(req, res) {
  try {
    const doc = await Resume.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Not found" });
    const abs = path.join(resumesDir, doc.storedFileName);
    await fs.unlink(abs).catch(() => {});
    await doc.deleteOne();
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to delete" });
  }
}