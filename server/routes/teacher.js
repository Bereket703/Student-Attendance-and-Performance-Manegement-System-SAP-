
import express from "express";
import { addTeacher, upload ,getTeacher} from "../controllers/teacherController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Use upload.single("image") to handle image upload
router.post("/add", authMiddleware, upload.single("image"), addTeacher);
router.get("/",authMiddleware, getTeacher);
//router.get("/:id",authMiddleware, getCourse)
//router.put("/:id",authMiddleware, updateCourse)
//router.delete("/:id",authMiddleware, deleteCourse)

export default router;


