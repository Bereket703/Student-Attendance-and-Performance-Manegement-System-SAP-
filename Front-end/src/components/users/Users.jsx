import React, { useEffect, useState } from "react";
import axios from "axios";


const Users = () => {
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const headers = { Authorization: `Bearer ${token}` };

        const res = await axios.get("http://localhost:4000/api/user", { headers });

        setStudents(res.data.students || []);
        setTeachers(res.data.teachers || []);
      } catch (error) {
        console.error("Error fetching users:", error);
        alert("Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <div className="loading">Loading users...</div>;

  return (
    <div className="users-page">
      <h2>Users Management</h2>

      {/* Teachers Table */}
      <h3>Teachers ({teachers.length})</h3>
      <table className="users-table">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Email</th>
            <th>Gender</th>
            <th>Course</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((t) => (
            <tr key={t._id}>
              <td>{t.fullName}</td>
              <td>{t.email}</td>
              <td>{t.gender}</td>
              <td>{t.course?.course_name || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Students Table */}
      <h3>Students ({students.length})</h3>
      <table className="users-table">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Email</th>
            <th>Gender</th>
            <th>Course</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.fullName}</td>
              <td>{s.email}</td>
              <td>{s.gender}</td>
              <td>{s.course?.course_name || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
