import { Router } from "express";
import { history, points } from "../controllers/pointsController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.get("/", requireAuth, points);
router.get("/history", requireAuth, history);
export default router;
