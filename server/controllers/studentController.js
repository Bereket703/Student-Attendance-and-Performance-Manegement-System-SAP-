import Student from "../models/Student.js";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import multer from "multer";
import path from "path";
import mongoose from "mongoose";

// ---------------- Multer setup for file uploads ----------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "public/uploads"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// ---------------- Helper to generate unique IDs ----------------
const generateStudentId = () => `STU${Date.now()}${Math.floor(1000 + Math.random() * 9000)}`;

// ---------------- Add Student ----------------
const addStudent = async (req, res) => {
  try {
    const { fullName, email, gender, dob, course, password, role } = req.body;

    // Validate required fields
    if (!fullName || !email || !dob || !password)
      return res.status(400).json({ success: false, error: "Missing required fields" });

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ success: false, error: "User already exists" });

    // Hash password
    const hashPassword = await bcrypt.hash(password, 10);

    // Create User
    const newUser = new User({
      fullName,
      email,
      gender,
      password: hashPassword,
      role: role || "student",
      image: req.file ? req.file.filename : "",
    });
    const savedUser = await newUser.save();

    // Validate course ObjectId if provided
    let courseId = course && mongoose.Types.ObjectId.isValid(course) ? course : null;

    // Create Student
    const newStudent = new Student({
      userId: savedUser._id,
      studentId: generateStudentId(),
      fullName,
      email,
      gender,
      dob,
      course: courseId,
      password: hashPassword,
      image: req.file ? req.file.filename : "",
    });

    await newStudent.save();
    return res.status(200).json({ success: true, message: "Student created successfully", student: newStudent });
  } catch (error) {
    console.error("Add Student Error:", error);
    return res.status(500).json({ success: false, error: "Server error while adding student" });
  }
};

// ---------------- Get All Students ----------------
const getStudents = async (req, res) => {
  try {
    const students = await Student.find().populate("course", "course_name");
    return res.status(200).json({ success: true, students });
  } catch (error) {
    console.error("Get Students Error:", error);
    return res.status(500).json({ success: false, error: "Server error while fetching students" });
  }
};

// ---------------- Get Single Student by ID ----------------
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ success: false, error: "Invalid student ID" });

    const student = await Student.findById(id).populate("course", "course_name");
    if (!student) return res.status(404).json({ success: false, error: "Student not found" });

    return res.status(200).json({ success: true, student });
  } catch (error) {
    console.error("Get Student Error:", error);
    return res.status(500).json({ success: false, error: "Server error while fetching student" });
  }
};

// ---------------- Update Student ----------------
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, email, gender, dob, course, password, role } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ success: false, error: "Invalid student ID" });

    const student = await Student.findById(id);
    if (!student) return res.status(404).json({ success: false, error: "Student not found" });

    // Update fields
    if (fullName) student.fullName = fullName;
    if (email) student.email = email;
    if (gender) student.gender = gender;
    if (dob) student.dob = new Date(dob);
    if (course && mongoose.Types.ObjectId.isValid(course)) student.course = course;
    if (role) student.role = role;
    if (req.file) student.image = req.file.filename;
    if (password) student.password = await bcrypt.hash(password, 10);

    await student.save();
    return res.status(200).json({ success: true, message: "Student updated successfully", student });
  } catch (error) {
    console.error("Update Student Error:", error);
    return res.status(500).json({ success: false, error: "Server error while updating student" });
  }
};

// ---------------- Delete Student ----------------
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ success: false, error: "Invalid student ID" });

    const deletedStudent = await Student.findByIdAndDelete(id);
    if (!deletedStudent) return res.status(404).json({ success: false, error: "Student not found" });

    // Optionally delete the linked user
    await User.findByIdAndDelete(deletedStudent.userId);

    return res.status(200).json({ success: true, message: "Student deleted successfully", student: deletedStudent });
  } catch (error) {
    console.error("Delete Student Error:", error);
    return res.status(500).json({ success: false, error: "Server error while deleting student" });
  }
};

// ---------------- Exports ----------------
export {
  addStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  upload,
};
