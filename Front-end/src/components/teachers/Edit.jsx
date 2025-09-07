import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditTeacher = () => {
  const { id } = useParams(); // teacher ID
  const navigate = useNavigate();

  const [teacher, setTeacher] = useState({});
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [image, setImage] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch teacher
        const teacherRes = await axios.get(
          `http://localhost:4000/api/teacher/${id}`,
          { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
        );
        if (teacherRes.data.success) setTeacher(teacherRes.data.teacher);

        // Fetch courses
        const coursesRes = await axios.get("http://localhost:4000/api/course", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (coursesRes.data.success) setCourses(coursesRes.data.courses);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    setTeacher({ ...teacher, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    if (e.target.files[0]) setImage(e.target.files[0]);
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  const formData = new FormData();
  formData.append("fullName", teacher.fullName);
  formData.append("email", teacher.email);
  formData.append("gender", teacher.gender);
  formData.append("dob", teacher.dob);

  // Send only the course _id
  formData.append("course", teacher.course._id || teacher.course);

  if (image) formData.append("image", image);

  try {
    const res = await axios.put(
      `http://localhost:4000/api/teacher/${id}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    if (res.data.success) {
      alert("Teacher updated successfully!");
      navigate("/admin-dashboard/teacher");
    }
  } catch (err) {
    console.error("Update error:", err);
    alert(err.response?.data?.error || "Failed to update teacher");
  }
};


  if (loading) return <div>Loading...</div>;

  return (
    <div className="edit-teacher-container">
      <h2>Edit Teacher</h2>
      <form onSubmit={handleSubmit} className="edit-teacher-form">
        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          value={teacher.fullName || ""}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={teacher.email || ""}
          onChange={handleChange}
          required
        />

        <label>Gender</label>
        <select
          name="gender"
          value={teacher.gender || ""}
          onChange={handleChange}
        >
          <option value="">Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <label>Date of Birth</label>
        <input
          type="date"
          name="dob"
          value={teacher.dob ? teacher.dob.substring(0, 10) : ""}
          onChange={handleChange}
        />

        <label>Course</label>
        <select
          name="course"
          value={teacher.course?._id || teacher.course || ""}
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

        <label>Profile Image</label>
        <input type="file" accept="image/*" onChange={handleImageChange} />
        {teacher.image && (
          <div className="preview-img">
            <img
              src={`http://localhost:4000/uploads/${teacher.image}`}
              alt="profile"
              width="80"
              height="80"
              style={{ borderRadius: "50%" }}
            />
          </div>
        )}

        <button type="submit" className="btn-save">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditTeacher;
