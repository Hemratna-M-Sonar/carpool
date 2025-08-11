import express from "express";
import {getCompleteProfile, upsertProfile, deleteProfile} from "../controllers/profileController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/me", verifyToken, getCompleteProfile);
router.post("/me", verifyToken, upsertProfile);
router.delete("/me", verifyToken, deleteProfile);

export default router;