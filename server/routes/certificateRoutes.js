import { Router } from "express";
import { requireAdminKey } from "../middleware/requireAdminKey.js";
import { uploadCertificates } from "../middleware/certificateUpload.js";
import {
  getCertificates,
  createCertificates,
  deleteCertificate,
} from "../controllers/certificateController.js";

const router = Router();

router.get("/", getCertificates);
router.post("/", requireAdminKey, uploadCertificates.array("files", 20), createCertificates);
router.delete("/:id", requireAdminKey, deleteCertificate);

export default router;
