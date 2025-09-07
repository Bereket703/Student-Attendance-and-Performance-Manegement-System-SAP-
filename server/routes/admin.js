import express from "express";
import { getProfile, updateAdmin } from "../controllers/adminController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.get("/profile", authMiddleware, getProfile);

// routes/adminRoutes.js
router.put("/update", authMiddleware, updateAdmin);


export default router;

