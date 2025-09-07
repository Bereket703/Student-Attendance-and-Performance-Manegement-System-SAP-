import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Edit = () => {
  const { id } = useParams(); // get teacher id from URL
  const navigate = useNavigate();
  const [teacher,setTeacher] = useState([])
  const [teacherLoading,setTeacherLoading] =useState(false)

 
  const [image, setImage] = useState(null);

  useEffect(() => {
    setTeacherLoading(true)
    // fetch teacher by ID
    const fetchTeacher = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/api/teacher/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (res.data.success) {
          setTeacher(res.data.teacher);
        }
      } catch (error) {
        console.error("Error fetching teacher:", error);
      } finally{
        setTeacherLoading(false)
      }
    };
    fetchTeacher();
  }, [id]);

  const handleChange = (e) => {
    setTeacher({ ...teacher, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("fullName", teacher.fullName);
    formData.append("email", teacher.email);
    formData.append("gender", teacher.gender);
    formData.append("dob", teacher.dob);
    formData.append("course", teacher.course);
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
        alert("Teacher updated successfully");
        navigate("/admin-dashboard/teachers"); // redirect back to list
      }
    } catch (error) {
      console.error("Error updating teacher:", error);
      alert("Failed to update teacher");
    }
  };

  return (
    <>{teacherLoading ? <div>Loading ----</div>:
    <div className="edit-teacher-container">
      <h2>Edit Teacher</h2>
      <form onSubmit={handleSubmit} className="edit-teacher-form">
        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          value={teacher.fullName}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={teacher.email}
          onChange={handleChange}
          required
        />

        <label>Gender</label>
        <select name="gender" value={teacher.gender} onChange={handleChange}>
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
        <input
          type="text"
          name="course"
          value={teacher.course}
          onChange={handleChange}
        />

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

        <button type="submit" className="btn-save">Save Changes</button>
      </form>
    </div>
}</>
  );
};

export default Edit;
