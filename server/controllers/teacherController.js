import Teacher from "../models/Teacher.js";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import multer from "multer";
import path from "path";

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "public/uploads"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// Helper to generate unique teacherId
const generateTeacherId = () => `TCHR${Date.now()}${Math.floor(1000 + Math.random() * 9000)}`;

// Add Teacher
const addTeacher = async (req, res) => {
  try {
    const { fullName, email, gender, dob, course, password, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, error: "User already exists" });
    }

    // Hash password
    const hashPassword = await bcrypt.hash(password, 10);

    // Create User
    const newUser = new User({
      fullName,
      email,
      gender,
      password: hashPassword,
      role: role || "teacher",
      image: req.file ? req.file.filename : "",
    });
    const savedUser = await newUser.save();

    // Create Teacher
    const newTeacher = new Teacher({
      userId: savedUser._id,
      teacherId: generateTeacherId(), // auto-generated
      fullName,
      email,
      gender,
      dob,
      course,
      password: hashPassword,
      image: req.file ? req.file.filename : "",
    });

    await newTeacher.save();

    return res.status(200).json({ success: true, message: "Teacher created" });
  } catch (error) {
    console.error("Add Teacher Error:", error);
    return res.status(500).json({ success: false, error: "Server error in adding a teacher" });
  }
};

// Get Teachers
const getTeacher = async (req, res) => {
  try {
    const teachers = await Teacher.find(); // remove populate if course is not a ref
    return res.status(200).json({ success: true, teachers });
  } catch (error) {
    console.error("Get Teacher Error:", error);
    return res.status(500).json({ success: false, error: "Server error while fetching teachers" });
  }
};

export { addTeacher, upload, getTeacher };
