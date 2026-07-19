import { Router } from "express";
import { requireAdminKey } from "../middleware/requireAdminKey.js";
import { uploadResumes } from "../middleware/resumeUpload.js";
import {
  getResumes,
  createResumes,
  updateResume,
  deleteResume,
} from "../controllers/resumeController.js";

const router = Router();

router.get("/", getResumes);
router.post("/", requireAdminKey, uploadResumes.array("files", 5), createResumes);
router.patch("/:id", requireAdminKey, updateResume);
router.delete("/:id", requireAdminKey, deleteResume);

export default router;