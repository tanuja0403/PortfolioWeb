import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema(
  {
    type: { type: String, required: true, trim: true }, // e.g., "Internship", "Job", "Certification"
    title: { type: String, required: true, trim: true },
    org: { type: String, required: true, trim: true }, // organization/company
    period: { type: String, required: true, trim: true }, // e.g., "Summer 2025", "2024-2025"
    description: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 }, // for custom ordering
  },
  { timestamps: true }
);

// Index for ordering
experienceSchema.index({ order: 1, createdAt: -1 });

export default mongoose.model("Experience", experienceSchema);