import { Router } from "express";
import { active, checkin, doCheckout } from "../controllers/checkinController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.get("/active", requireAuth, active);
router.post("/", requireAuth, checkin);
router.post("/:id/checkout", requireAuth, doCheckout);
export default router;
