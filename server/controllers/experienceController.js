import Experience from "../models/Experience.js";

export async function getExperiences(_req, res) {
  try {
    const experiences = await Experience.find()
      .sort({ order: 1, createdAt: -1 })
      .lean();
    res.json(experiences);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to fetch experiences" });
  }
}

export async function createExperience(req, res) {
  try {
    const { type, title, org, period, description, order } = req.body;
    if (!type || !title || !org || !period || !description) {
      return res.status(400).json({
        message: "type, title, org, period, and description are required"
      });
    }

    const experience = await Experience.create({
      type,
      title,
      org,
      period,
      description,
      order: order || 0,
    });
    res.status(201).json(experience);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to create experience" });
  }
}

export async function updateExperience(req, res) {
  try {
    const { type, title, org, period, description, order } = req.body;
    const updates = {};

    if (type !== undefined) updates.type = type;
    if (title !== undefined) updates.title = title;
    if (org !== undefined) updates.org = org;
    if (period !== undefined) updates.period = period;
    if (description !== undefined) updates.description = description;
    if (order !== undefined) updates.order = order;

    const experience = await Experience.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!experience) {
      return res.status(404).json({ message: "Experience not found" });
    }

    res.json(experience);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to update experience" });
  }
}

export async function deleteExperience(req, res) {
  try {
    const experience = await Experience.findByIdAndDelete(req.params.id);
    if (!experience) {
      return res.status(404).json({ message: "Experience not found" });
    }
    res.json({ message: "Experience deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to delete experience" });
  }
}

export async function reorderExperiences(req, res) {
  try {
    const { experiences } = req.body; // Array of { id, order }

    if (!Array.isArray(experiences)) {
      return res.status(400).json({ message: "experiences must be an array" });
    }

    const bulkOps = experiences.map((exp) => ({
      updateOne: {
        filter: { _id: exp.id },
        update: { order: exp.order },
      },
    }));

    await Experience.bulkWrite(bulkOps);
    res.json({ message: "Experiences reordered successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to reorder experiences" });
  }
}