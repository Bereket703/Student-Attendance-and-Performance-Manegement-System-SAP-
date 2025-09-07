import express from "express";
import { addUser, getUsers, updateUser, deleteUser, upload } from "../controllers/userController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Add new user (student/teacher)
router.post("/add", upload.single("image"), addUser,authMiddleware);

// Get all users
router.get("/", getUsers, authMiddleware);

// Update user
router.put("/:role/:id", upload.single("image"), updateUser, authMiddleware); // /teacher/:id or /student/:id

// Delete user
router.delete("/:role/:id", deleteUser, authMiddleware);

export default router;
