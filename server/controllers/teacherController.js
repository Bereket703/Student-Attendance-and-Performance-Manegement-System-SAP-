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

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ success: false, error: "User already exists" });

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      fullName,
      email,
      gender,
      password: hashPassword,
      role: role || "teacher",
      image: req.file ? req.file.filename : "",
    });
    const savedUser = await newUser.save();

    const newTeacher = new Teacher({
      userId: savedUser._id,
      teacherId: generateTeacherId(),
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
    const teachers = await Teacher.find();
    return res.status(200).json({ success: true, teachers });
  } catch (error) {
    console.error("Get Teacher Error:", error);
    return res.status(500).json({ success: false, error: "Server error while fetching teachers" });
  }
};

// Update Teacher
const updateTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Request body:", req.body);
    console.log("Uploaded file:", req.file);

    const { fullName, email, gender, dob, course, password, role } = req.body;

    const teacher = await Teacher.findById(id);
    if (!teacher) return res.status(404).json({ success: false, error: "Teacher not found" });

    if (fullName) teacher.fullName = fullName;
    if (email) teacher.email = email;
    if (gender) teacher.gender = gender;
    if (dob) teacher.dob = new Date(dob);
    if (course) teacher.course = course;
    if (role) teacher.role = role;
    if (req.file) teacher.image = req.file.filename;
    if (password) teacher.password = await bcrypt.hash(password, 10);

    await teacher.save();
    res.status(200).json({ success: true, message: "Teacher updated successfully", teacher });

  } catch (error) {
    console.error("Update Teacher Error:", error);
    res.status(500).json({ success: false, error: error.message || "Server error while updating teacher" });
  }
};


// Delete Teacher
const deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTeacher = await Teacher.findByIdAndDelete(id);
    if (!deletedTeacher) return res.status(404).json({ success: false, error: "Teacher not found" });
    return res.status(200).json({ success: true, teacher: deletedTeacher });
  } catch (error) {
    console.error("Delete Teacher Error:", error);
    return res.status(500).json({ success: false, error: "Server error" });
  }
};

// Get single teacher by ID
const getTeacherById = async (req, res) => {
  try {
    const { id } = req.params;

    // Find teacher and populate course
    const teacher = await Teacher.findById(id).populate("course", "course_name");
    if (!teacher) {
      return res.status(404).json({ success: false, error: "Teacher not found" });
    }

    return res.status(200).json({ success: true, teacher });
  } catch (error) {
    console.error("Get Teacher Error:", error);
    return res.status(500).json({ success: false, error: "Server error while fetching teacher" });
  }
};

export { getTeacherById, addTeacher, getTeacher, updateTeacher, deleteTeacher, upload };


