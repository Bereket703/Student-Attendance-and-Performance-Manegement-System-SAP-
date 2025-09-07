import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const View = () => {
  const { id } = useParams(); // get teacher id from URL
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeacher = async () => {
      try {
        const response = await axios.get(
          `http://localhost:4000/api/teacher/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (response.data.success) {
          setTeacher(response.data.teacher);
        }
      } catch (error) {
        console.error("Error fetching teacher:", error);
        alert("Failed to fetch teacher profile");
      } finally {
        setLoading(false);
      }
    };

    fetchTeacher();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!teacher) return <div>Teacher not found</div>;

  return (
    <div className="teacher-profile-container">
      <Link to="/admin-dashboard/teachers" className="back-btn">
        &larr; Back to Teachers
      </Link>

      <div className="teacher-profile-card">
        <img
          src={
            teacher.image
              ? `http://localhost:4000/public/uploads/${teacher.image}`
              : "https://via.placeholder.com/150"
          }
          alt={teacher.fullName}
          className="teacher-profile-image"
        />

        <div className="teacher-details">
          <h2>{teacher.fullName}</h2>
          <p><strong>Email:</strong> {teacher.email}</p>
          <p><strong>Gender:</strong> {teacher.gender}</p>
          <p><strong>Date of Birth:</strong> {teacher.dob}</p>
          <p><strong>Course:</strong> {teacher.course?.course_name || "N/A"}</p>
        </div>
      </div>
    </div>
  );
};

export default View;
