// student.js
import express from "express";
import { addStudent, getStudents, getStudentById, updateStudent, deleteStudent, upload } from "../controllers/studentController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Routes
router.post("/add",authMiddleware, upload.single("image"), addStudent);
router.get("/", authMiddleware, getStudents); 
router.get("/:id", authMiddleware, getStudentById);
router.put("/:id", authMiddleware, upload.single("image"), updateStudent);
router.delete("/:id", authMiddleware, deleteStudent);


export default router;
