import { useNavigate } from "react-router-dom";
import axios from "axios";

export const columns = [
  { name: "S No", selector: (row) => row.sno },
  { name: "Course Name", selector: (row) => row.course_name, sortable: true },
  { name: "Action", selector: (row) => row.action },
];

export const CourseButtons = ({ _id, onCourseDelete }) => {
  const navigate = useNavigate();

  const handelDelete = async (id) => {
    if (!window.confirm("Do you want to delete?")) return;

    try {
      const response = await axios.delete(`http://localhost:4000/api/course/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (response.data.success) onCourseDelete(id);
    } catch (error) {
      console.error("Delete course error:", error);
      alert("Failed to delete course");
    }
  };

  return (
    <div>
      <button className="btn-edit" onClick={() => navigate(`/admin-dashboard/course/${_id}`)}>
        EDIT
      </button>
      <button className="btn-delete" onClick={() => handelDelete(_id)}>
        DELETE
      </button>
    </div>
  );
};
