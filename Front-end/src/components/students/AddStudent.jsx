import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { fetchCourse } from "../../utils/TeacherHelper.jsx";

const AddStudent = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  
const [student, setStudent] = useState({
  fullName: "",
  email: "",
  gender: "",
  password: "",
  course: "",
  dob: "", // added
  image: null,
});



  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle text input changes
const handleChange = (e) => {
  const { name, value } = e.target;
  setStudent({ ...student, [name]: value });
};


  useEffect(() => {
  const getCourses = async () => {
    const data = await fetchCourse();
    setCourses(data); // array of courses from backend
  };
  getCourses();
}, []);

  // Handle image file
  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!student.fullName || !student.email || !student.gender || !student.course) {
    alert("Please fill all required fields");
    return;
  }

  const formData = new FormData();
  formData.append("fullName", student.fullName);
  formData.append("email", student.email);
  formData.append("dob", student.dob);
  formData.append("gender", student.gender);
  formData.append("course", student.course);
  formData.append("password", student.password);
  if (image) formData.append("image", image);

  setLoading(true);
  try {
    const res = await axios.post("http://localhost:4000/api/student/add", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    if (res.data.success) {
      alert("Student added successfully!");
      navigate("/admin-dashboard/student");
    }
  } catch (error) {
    console.error("Add student error:", error);
    alert(error.response?.data?.error || "Failed to add student");
  } finally {
    setLoading(false);
  }
}; 

  return (
    <div className="form-container">
      <h2>Add New Student</h2>
      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          value={student.fullName}
          onChange={handleChange}
          placeholder="Enter full name"
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={student.email}
          onChange={handleChange}
          placeholder="Enter email"
          required
        />
        <div className="form-group">
  <label>Date of Birth</label>
  <input
    type="date"
    name="dob"
    value={student.dob}
    onChange={handleChange}
    required
  />
</div>


        <label>Gender</label>
        <select name="gender" value={student.gender} onChange={handleChange} required>
          <option value="">Select gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          
        </select>

        <label>Course</label>
        <select
  name="course"
  value={student.course}
  onChange={handleChange}
  required
>
  <option value="">Select course</option>
  {courses.map((c) => (
    <option key={c._id} value={c._id}>
      {c.course_name}
    </option>
  ))}
</select>

       

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={student.password}
          onChange={handleChange}
          placeholder="Enter password"
        />

        <label>Profile Image</label>
        <input type="file" accept="image/*" onChange={handleImageChange} />

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Student"}
        </button>
      </form>
    </div>
  );
};

export default AddStudent
