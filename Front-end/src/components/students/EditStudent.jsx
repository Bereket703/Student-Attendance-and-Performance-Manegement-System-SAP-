import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { fetchCourse } from "../../utils/TeacherHelper.jsx"; // if you use this to get courses

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState({
    fullName: "",
    email: "",
    gender: "",
    dob: "",
    course: "",
    password: "",
  });
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch student data
  useEffect(() => {
    const fetchStudent = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`http://localhost:4000/api/student/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (res.data.success) {
          setStudent(res.data.student);
        }
      } catch (err) {
        console.error("Error fetching student:", err);
        alert(err.response?.data?.error || "Failed to fetch student");
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();

    // Fetch courses for the select dropdown
    const getCourses = async () => {
      const data = await fetchCourse();
      setCourses(data);
    };
    getCourses();
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  // Submit updated student
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `http://localhost:4000/api/student/${id}`,
        student,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (res.data.success) {
        alert("Student updated successfully!");
        navigate("/admin-dashboard/students");
      }
    } catch (err) {
      console.error("Error updating student:", err);
      alert(err.response?.data?.error || "Failed to update student");
    }
  };

  return loading ? (
    <div>Loading...</div>
  ) : (
    <div className="form-container">
      <h3>Edit Student</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={student.fullName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={student.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Date of Birth</label>
          <input
            type="date"
            name="dob"
            value={student.dob ? student.dob.split("T")[0] : ""}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <select name="gender" value={student.gender} onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div className="form-group">
          <label>Course</label>
          <select name="course" value={student.course} onChange={handleChange} required>
            <option value="">Select Course</option>
            {courses.map((c) => (
              <option key={c._id} value={c._id}>
                {c.course_name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={student.password}
            onChange={handleChange}
            placeholder="Enter new password (optional)"
          />
        </div>

        <div className="form-buttons">
          <button type="submit" className="btn-submit">
            Save Changes
          </button>
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate("/admin-dashboard/manage-student")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditStudent;
