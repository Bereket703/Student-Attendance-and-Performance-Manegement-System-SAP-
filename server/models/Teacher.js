
import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
  teacherId: { type: String, required: true, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  gender: { type: String },
  dob: { type: Date, required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" }, // <-- must match
  password: { type: String, required: true, minlength: 6 },
  image: { type: String, default: null },
}, { timestamps: true });

export default mongoose.model("Teacher", teacherSchema);
