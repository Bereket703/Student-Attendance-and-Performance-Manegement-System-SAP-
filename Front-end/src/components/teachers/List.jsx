import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DataTable from "react-data-table-component";
import axios from "axios";
import { teacherColumns, TeacherButtons } from "../../utils/TeacherHelper.jsx";

const List = () => {
  const [teachers, setTeachers] = useState([]);
  const [teacherLoading, setTeacherLoading] = useState(false);
  const [filteredTeachers, setFilteredTeachers] = useState([]);
  const customStyles = {
  headCells: {
    style: {
      justifyContent: "center",
      fontWeight: "bold",
      fontSize: "14px",
    },
  },
  cells: {
    style: {
      justifyContent: "center",
      padding: "8px",
    },
  },
  rows: {
    style: {
      minHeight: "50px", // custom row height
    },
  },
};


   

  const onTeacherDelete = (id) => {
    const newTeachers = teachers.filter((t) => t._id !== id);
    setTeachers(newTeachers);
    setFilteredTeachers(newTeachers);
  };

  useEffect(() => {
    setTeacherLoading(true);

    const fetchTeachers = async () => {
      try {
        const response = await axios.get("http://localhost:4000/api/teacher", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

if (response.data.success) {
  let sno = 1;
  const data = response.data.teachers.map((t) => ({
    _id: t._id,
    sno: sno++,
    fullName: t.fullName,
    email: t.email,
    gender: t.gender,
    course: t.course?.course_name || "",
    profileImage: t.image || "/default-avatar.png",
    action: (<TeacherButtons _id={t._id} onTeacherDelete={onTeacherDelete} />)
  }));

  setTeachers(data);
  setFilteredTeachers(data);
}

      } catch (error) {
        console.error("Error fetching teachers:", error);
        alert("Failed to fetch teachers");
      } finally {
        setTeacherLoading(false);
      }
    };

    fetchTeachers();
  }, []);

  const filterTeacher = (e) => {
    const records = teachers.filter((t) =>
      t.fullName.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setFilteredTeachers(records);
  };

  

  return (
    <>
      {teacherLoading ? (
        <div>Loading ...</div>
      ) : (
        <div className="teacher-container">
          <div className="teacher-header">
            <h3>Manage Teachers</h3>
            <Link to="/admin-dashboard/add-teacher" className="add-teacher-btn">
              Add New Teacher
            </Link>
          </div>

          <div className="teacher-search">
            <input
              type="text"
              placeholder="Search by teacher name"
              onChange={filterTeacher}
            />
          </div>

          <div className="data-table-container">
          

<DataTable
  columns={teacherColumns}
  data={filteredTeachers}
  pagination
  highlightOnHover
  customStyles={customStyles}  // ✅ apply your styles
/>


          </div>
        </div>
      )}
    </>
  );
};

export default List;
