import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DataTable from "react-data-table-component";
import axios from "axios";
import { studentColumns, StudentButtons } from "../../utils/StudentHelper.jsx";

const studentList = () => {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  const onStudentDelete = (id) => {
    const newStudents = students.filter((s) => s._id !== id);
    setStudents(newStudents);
    setFilteredStudents(newStudents);
  };

  useEffect(() => {
    setLoading(true);
    const fetchStudents = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/student", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        if (res.data.success) {
          let sno = 1;
          const data = res.data.students.map((s) => ({
            _id: s._id,
            sno: sno++,
            fullName: s.fullName,
            email: s.email,
            gender: s.gender,
            className: s.className || "",
            profileImage: s.image || "/default-avatar.png",
            action: <StudentButtons _id={s._id} onStudentDelete={onStudentDelete} />,
          }));
          setStudents(data);
          setFilteredStudents(data);
        }
      } catch (error) {
        console.error("Error fetching students:", error);
        alert("Failed to fetch students");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const filterStudent = (e) => {
    const records = students.filter((s) =>
      s.fullName.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setFilteredStudents(records);
  };

  const customStyles = {
    headCells: { style: { justifyContent: "center" } },
    cells: { style: { justifyContent: "center" } },
  };

  return (
    <div className="student-container">
      {loading ? (
        <div>Loading...</div>
      ) : (
        <>
          <div className="student-header">
            <h3>Manage Students</h3>
            <Link to="/admin-dashboard/add-student" className="add-student-btn">
              Add New Student
            </Link>
          </div>

          <div className="student-search">
            <input
              type="text"
              placeholder="Search by student name"
              onChange={filterStudent}
            />
          </div>

          <div className="data-table-container">
            <DataTable
              columns={studentColumns}
              data={filteredStudents}
              pagination
              highlightOnHover
              customStyles={customStyles}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default studentList
