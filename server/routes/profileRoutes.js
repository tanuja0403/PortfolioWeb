import { Router } from "express";
import { requireAdminKey } from "../middleware/requireAdminKey.js";
import { getProfile, updateProfile } from "../controllers/profileController.js";

const router = Router();

router.get("/", getProfile);
router.patch("/", requireAdminKey, updateProfile);

export default router;
