import "dotenv/config";
import mongoose from "mongoose";
import Project from "../models/Project.js";

const samples = [
  {
    title: "Portfolio CMS API",
    description:
      "REST API for projects and contact messages built with Express and MongoDB. Ready to extend with auth for admin-only writes.",
    techStack: ["Node.js", "Express", "MongoDB", "Mongoose"],
    githubLink: "https://github.com/yourusername/portfolio",
    liveLink: "",
  },
  {
    title: "Task Flow App",
    description:
      "Full-stack productivity app with React UI and JWT-ready backend patterns. Demonstrates clean component structure and API integration.",
    techStack: ["React", "Node.js", "MongoDB"],
    githubLink: "https://github.com/yourusername",
    liveLink: "",
  },
];

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("Set MONGODB_URI in server/.env");
    process.exit(1);
  }
  await mongoose.connect(uri);
  await Project.deleteMany({ title: { $in: samples.map((s) => s.title) } });
  await Project.insertMany(samples);
  console.log("Seed complete:", samples.length, "projects");
  await mongoose.disconnect();
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
