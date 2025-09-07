import Course from "../models/Course.js";

// Get all courses
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    return res.status(200).json({ success: true, courses });
  } catch (error) {
    console.error("getCourses error:", error);
    return res.status(500).json({ success: false, error: "Server error" });
  }
};

// Add a new course
const addCourse = async (req, res) => {
  try {
    const { course_name, description } = req.body;
    const newCourse = new Course({ course_name, description });
    await newCourse.save();
    return res.status(200).json({ success: true, course: newCourse });
  } catch (error) {
    console.error("addCourse error:", error);
    return res.status(500).json({ success: false, error: "Server error" });
  }
};

// Get single course by ID
const getCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id);
    if (!course) return res.status(404).json({ success: false, error: "Course not found" });
    return res.status(200).json({ success: true, course });
  } catch (error) {
    console.error("getCourse error:", error);
    return res.status(500).json({ success: false, error: "Server error" });
  }
};

// Update course
const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { course_name, description } = req.body;
    const updatedCourse = await Course.findByIdAndUpdate(
      id,
      { course_name, description },
      { new: true }
    );
    if (!updatedCourse) return res.status(404).json({ success: false, error: "Course not found" });
    return res.status(200).json({ success: true, course: updatedCourse });
  } catch (error) {
    console.error("updateCourse error:", error);
    return res.status(500).json({ success: false, error: "Server error" });
  }
};

// Delete course
const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedCourse = await Course.findByIdAndDelete(id);
    if (!deletedCourse) return res.status(404).json({ success: false, error: "Course not found" });
    return res.status(200).json({ success: true, course: deletedCourse });
  } catch (error) {
    console.error("deleteCourse error:", error);
    return res.status(500).json({ success: false, error: "Server error" });
  }
};

export { getCourses, addCourse, getCourse, updateCourse, deleteCourse };
