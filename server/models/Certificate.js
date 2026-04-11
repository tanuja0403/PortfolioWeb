import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema(
  {
    originalName: { type: String, required: true, trim: true },
    storedFileName: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, default: 0 },
    relativePath: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Certificate", certificateSchema);
