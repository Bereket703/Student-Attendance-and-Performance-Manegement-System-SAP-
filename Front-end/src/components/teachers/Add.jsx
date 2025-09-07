import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


const AddTeacher = () => {
  const [teacher, setTeacher] = useState({
    fullName: "",
    email: "",
    gender: "",
    dob: "",
    course: "",
    password: "",
  });
  const [image, setImage] = useState(null);
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  // Fetch courses
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/course", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (res.data.success) setCourses(res.data.courses);
      } catch (err) {
        console.error(err);
        alert("Failed to load courses");
      }
    };
    fetchCourses();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTeacher({ ...teacher, [name]: value });
  };

  const handleImageChange = (e) => setImage(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(teacher).forEach((key) => formData.append(key, teacher[key]));
    if (image) formData.append("image", image);

    try {
      const res = await axios.post(
        "http://localhost:4000/api/teacher/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (res.data.success) navigate("/admin-dashboard/teacher");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Server error");
    }
  };

  return (
    <div className="add-teacher-container">
      <h3 className="add-teacher-title">Add Teacher</h3>
      <form className="add-teacher-form" onSubmit={handleSubmit}>
        <input
          className="input-field"
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={teacher.fullName}
          onChange={handleChange}
          required
        />
        <input
          className="input-field"
          type="email"
          name="email"
          placeholder="Email"
          value={teacher.email}
          onChange={handleChange}
          required
        />
        <select
          className="input-field"
          name="course"
          value={teacher.course}
          onChange={handleChange}
          required
        >
          <option value="">--Select Course--</option>
          {courses.map((c) => (
            <option key={c._id} value={c._id}>
              {c.course_name}
            </option>
          ))}
        </select>
        <select
          className="input-field"
          name="gender"
          value={teacher.gender}
          onChange={handleChange}
          required
        >
          <option value="">--Select Gender--</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <input
          className="input-field"
          type="date"
          name="dob"
          value={teacher.dob}
          onChange={handleChange}
          required
        />
        <input
          className="input-field"
          type="password"
          name="password"
          placeholder="Password"
          value={teacher.password}
          onChange={handleChange}
          required
        />
        <input
          className="input-field"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />

        <div className="form-buttons">
          <button className="btn-submit" type="submit">
            Add Teacher
          </button>
          <button
            className="btn-cancel"
            type="button"
            onClick={() => navigate("/admin-dashboard/teacher")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTeacher;
