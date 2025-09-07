import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaUserGraduate, FaChalkboardTeacher, FaBook, FaClipboardList } from "react-icons/fa";
import SummeryCard from "../dashboard/SummeryCard.jsx";

const AdminSummary = () => {
  const [counts, setCounts] = useState({
    students: 0,
    teachers: 0,
    courses: 0,
    attendance: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const token = localStorage.getItem("token");

        // Fetch all endpoints in parallel
        const [studentsRes, teachersRes, coursesRes] = await Promise.all([
          axios.get("http://localhost:4000/api/student", { headers: { Authorization: `Bearer ${token}` } }),
          axios.get("http://localhost:4000/api/teacher", { headers: { Authorization: `Bearer ${token}` } }),
          axios.get("http://localhost:4000/api/course", { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        // Attendance endpoint may not exist yet, default to 0
        let attendanceCount = 0;
        try {
          const attendanceRes = await axios.get("http://localhost:4000/api/attendance", {
            headers: { Authorization: `Bearer ${token}` },
          });
          attendanceCount = attendanceRes.data.records?.length || 0;
        } catch {
          attendanceCount = 0;
        }

        setCounts({
          students: studentsRes.data.students?.length || 0,
          teachers: teachersRes.data.teachers?.length || 0,
          courses: coursesRes.data.courses?.length || 0,
          attendance: attendanceCount,
        });
      } catch (error) {
        console.error("Error fetching dashboard counts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div className="summary-container">
      <h2>Dashboard Overview</h2>
      <div className="summary-cards">
        <SummeryCard
          icon={<FaUserGraduate />}
          text="Total Students"
          number={counts.students}
          color="green"
        />
        <SummeryCard
          icon={<FaChalkboardTeacher />}
          text="Total Teachers"
          number={counts.teachers}
          color="yellow"
        />
        <SummeryCard
          icon={<FaBook />}
          text="Total Courses"
          number={counts.courses}
          color="red"
        />
        <SummeryCard
          icon={<FaClipboardList />}
          text="Attendance Records"
          number={counts.attendance}
          color="blue"
        />
      </div>
    </div>
  );
};

export default AdminSummary;
