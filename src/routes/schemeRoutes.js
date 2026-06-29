import express from "express";
import { getEligibleSchemes } from "../controllers/schemeController.js";

const router = express.Router();

router.post("/check", getEligibleSchemes);

export default router;