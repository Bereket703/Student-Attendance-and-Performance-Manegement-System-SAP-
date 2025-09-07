import User from "../models/User.js";
import Student from "../models/Student.js";
import Teacher from "../models/Teacher.js";
import bcrypt from "bcrypt";
import multer from "multer";
import path from "path";

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "public/uploads"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// Helpers
const generateId = (prefix) => `${prefix}${Date.now()}${Math.floor(1000 + Math.random() * 9000)}`;

// Add User (Student/Teacher)
const addUser = async (req, res) => {
  try {
    const { fullName, email, gender, dob, course, password, role } = req.body;
    if (!["student", "teacher"].includes(role)) return res.status(400).json({ success: false, error: "Invalid role" });

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ success: false, error: "User already exists" });

    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      fullName, email, gender, password: hashPassword, role, image: req.file ? req.file.filename : ""
    });
    const savedUser = await newUser.save();

    if (role === "teacher") {
      const teacher = new Teacher({
        userId: savedUser._id,
        teacherId: generateId("TCHR"),
        fullName, email, gender, dob, course, password: hashPassword, image: req.file ? req.file.filename : ""
      });
      await teacher.save();
    } else {
      const student = new Student({
        userId: savedUser._id,
        studentId: generateId("STU"),
        fullName, email, gender, dob, course, password: hashPassword, image: req.file ? req.file.filename : ""
      });
      await student.save();
    }

    return res.status(200).json({ success: true, message: `${role} created successfully` });
  } catch (err) {
    console.error("Add User Error:", err);
    return res.status(500).json({ success: false, error: "Server error while adding user" });
  }
};

// Get all users
const getUsers = async (req, res) => {
  try {
    const students = await Student.find().populate("course", "course_name");
    const teachers = await Teacher.find().populate("course", "course_name");
    return res.status(200).json({ success: true, students, teachers });
  } catch (err) {
    console.error("Get Users Error:", err);
    return res.status(500).json({ success: false, error: "Server error fetching users" });
  }
};

// Update User
const updateUser = async (req, res) => {
  try {
    const { id, role } = req.params; // id of student or teacher
    const { fullName, email, gender, dob, course, password } = req.body;

    let userModel = role === "teacher" ? Teacher : Student;
    let user = await userModel.findById(id);
    if (!user) return res.status(404).json({ success: false, error: `${role} not found` });

    if (fullName) user.fullName = fullName;
    if (email) user.email = email;
    if (gender) user.gender = gender;
    if (dob) user.dob = dob;
    if (course) user.course = course;
    if (req.file) user.image = req.file.filename;
    if (password) user.password = await bcrypt.hash(password, 10);

    await user.save();
    return res.status(200).json({ success: true, message: `${role} updated successfully`, user });
  } catch (err) {
    console.error("Update User Error:", err);
    return res.status(500).json({ success: false, error: "Server error updating user" });
  }
};

// Delete User
const deleteUser = async (req, res) => {
  try {
    const { id, role } = req.params;
    let userModel = role === "teacher" ? Teacher : Student;
    const deletedUser = await userModel.findByIdAndDelete(id);
    if (!deletedUser) return res.status(404).json({ success: false, error: `${role} not found` });
    await User.findByIdAndDelete(deletedUser.userId); // remove corresponding User
    return res.status(200).json({ success: true, message: `${role} deleted successfully` });
  } catch (err) {
    console.error("Delete User Error:", err);
    return res.status(500).json({ success: false, error: "Server error deleting user" });
  }
};

export { addUser, getUsers, updateUser, deleteUser, upload };
