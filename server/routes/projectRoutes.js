import { Router } from "express";
import { requireAdminKey } from "../middleware/requireAdminKey.js";
import { getProjects, createProject, deleteProject } from "../controllers/projectController.js";

const router = Router();

router.get("/", getProjects);
router.post("/", requireAdminKey, createProject);
router.delete("/:id", requireAdminKey, deleteProject);

export default router;
