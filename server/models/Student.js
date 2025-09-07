import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  studentId: { type: String, required: true, unique: true }, // unique student ID
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // reference to User if needed
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  gender: { type: String },
  dob: { type: Date, required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true }, // reference to Course
  password: { type: String, required: true, minlength: 6 },
  image: { type: String, default: null },
}, { timestamps: true });

export default mongoose.model("Student", studentSchema);
