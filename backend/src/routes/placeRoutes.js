import { Router } from "express";
import { getPlace, getPlaces, getStatus } from "../controllers/placeController.js";

const router = Router();
router.get("/", getPlaces);
router.get("/:id/status", getStatus);
router.get("/:id", getPlace);
export default router;
