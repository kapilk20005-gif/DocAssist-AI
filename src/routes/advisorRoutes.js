import express from "express";
import protect from "../middleware/authMiddleware.js";
import { getMissingDocuments } from "../controllers/advisorController.js";

const router = express.Router();

router.post("/missing-docs", protect, getMissingDocuments);

export default router;