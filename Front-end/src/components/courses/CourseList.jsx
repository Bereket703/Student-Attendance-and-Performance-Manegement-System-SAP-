import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DataTable from "react-data-table-component";
import { columns, CourseButtons } from "../../utils/CourseHelper";
import axios from "axios";

const CourseList = () => {
  const [course, setCourse] = useState([]);
  const [courseLoading, setCourseLoading] = useState(false);
  const [filteredCourse, setFilteredCourse] = useState([]);

  const onCourseDelete = (id) => {
    const newCourses = course.filter((c) => c._id !== id);
    setCourse(newCourses);
    setFilteredCourse(newCourses);
  };

  useEffect(() => {
    setCourseLoading(true);

    const fetchCourse = async () => {
      try {
        const response = await axios.get("http://localhost:4000/api/course", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        if (response.data.success) {
          let sno = 1;
          const data = response.data.courses.map((c) => ({
            _id: c._id,
            sno: sno++,
            course_name: c.course_name,
            action: <CourseButtons _id={c._id} onCourseDelete={onCourseDelete} />,
          }));

          setCourse(data);
          setFilteredCourse(data);
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
        alert("Failed to fetch courses");
      } finally {
        setCourseLoading(false);
      }
    };

    fetchCourse();
  }, []);

  const filterCourse = (e) => {
    const records = course.filter((c) =>
      c.course_name.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setFilteredCourse(records);
  };

  return (
    <>
      {courseLoading ? (
        <div>Loading ...</div>
      ) : (
        <div className="course-container">
          <div className="course-header">
            <h3>Manage Courses</h3>
            <Link to="/admin-dashboard/add-course" className="add-course-btn">
              Add New Course
            </Link>
          </div>

          <div className="course-search">
            <input type="text" placeholder="Search by course name" onChange={filterCourse} />
          </div>

          <div className="data-table-container">
            <DataTable columns={columns} data={filteredCourse} pagination highlightOnHover />
          </div>
        </div>
      )}
    </>
  );
};

export default CourseList;
