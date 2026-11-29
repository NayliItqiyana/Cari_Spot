import { Router } from "express";
import { createReport } from "../controllers/reportController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.post("/places/:placeId/reports", requireAuth, createReport);
export default router;
