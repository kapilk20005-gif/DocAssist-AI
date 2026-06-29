import express from "express";
import { getAnalytics } from "../controllers/adminController.js";
import protect from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

router.get("/analytics", protect, adminMiddleware, getAnalytics);

export default router;