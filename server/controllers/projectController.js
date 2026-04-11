import Project from "../models/Project.js";

export async function getProjects(_req, res) {
  try {
    const projects = await Project.find().sort({ createdAt: -1 }).lean();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to fetch projects" });
  }
}

export async function createProject(req, res) {
  try {
    const { title, description, techStack, githubLink, liveLink } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: "title and description are required" });
    }
    const stack = Array.isArray(techStack)
      ? techStack
      : typeof techStack === "string"
        ? techStack
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [];
    const project = await Project.create({
      title,
      description,
      techStack: stack,
      githubLink: githubLink || "",
      liveLink: liveLink || "",
    });
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to create project" });
  }
}

export async function deleteProject(req, res) {
  try {
    const doc = await Project.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ message: "Project not found" });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to delete project" });
  }
}
