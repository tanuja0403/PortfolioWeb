import { Router } from "express";
import { requireAdminKey } from "../middleware/requireAdminKey.js";
import {
  getExperiences,
  createExperience,
  updateExperience,
  deleteExperience,
  reorderExperiences
} from "../controllers/experienceController.js";

const router = Router();

router.get("/", getExperiences);
router.post("/", requireAdminKey, createExperience);
router.patch("/:id", requireAdminKey, updateExperience);
router.delete("/:id", requireAdminKey, deleteExperience);
router.post("/reorder", requireAdminKey, reorderExperiences);

export default router;