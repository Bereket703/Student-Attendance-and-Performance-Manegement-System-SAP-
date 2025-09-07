
import express from "express";
import {
  addTeacher,
  getTeacher,
  getTeacherById,
  updateTeacher,
  deleteTeacher,
  upload,
} from "../controllers/teacherController.js";


import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();





router.post("/add", upload.single("image"),authMiddleware, addTeacher);
router.get("/", getTeacher,authMiddleware);
router.get("/:id", getTeacherById,authMiddleware); // <-- this route
router.put("/:id", upload.single("image"), updateTeacher,authMiddleware);
router.delete("/:id", deleteTeacher,authMiddleware);

export default router;
