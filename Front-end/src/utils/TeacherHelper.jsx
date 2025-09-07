import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:4000/api/course";

// Fetch all courses
export const fetchCourse = async () => {
  let courses = [];

  try {
    const response = await axios.get(`${API_URL}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    if (response.data.success) {
      courses = response.data.courses;
    }
  } catch (error) {
    if (error.response && !error.response.data.success) {
      alert(error.response.data.error);
    } else {
      console.error("Fetch courses error:", error);
    }
  }

  return courses;
};

export const teacherColumns = [
  { name: "S No", selector: (row) => row.sno },
  {
    name: "Profile",
    selector: (row) => (
      <img
        src={row.profileImage || "/default-avatar.png"}
        alt={row.fullName}
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          objectFit: "cover",
        }}
      />
    ),
    width: "80px",
  },
  { name: "Full Name", selector: (row) => row.fullName, sortable: true },
  { name: "Email", selector: (row) => row.email },
  { name: "Gender", selector: (row) => row.gender },
  { name: "Course", selector: (row) => row.course },
  { name: "Action", selector: (row) => row.action },
]

export const TeacherButtons = ({ _id, onTeacherDelete }) => {
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    if (!window.confirm("Do you want to delete this teacher?")) return;

    try {
      const response = await axios.delete(
        `http://localhost:4000/api/teacher/${id}`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );

      if (response.data.success) {
        alert("Teacher deleted successfully");
        onTeacherDelete(id);
      }
    } catch (error) {
      console.error("Delete teacher error:", error);
      alert("Failed to delete teacher");
    }
  };

  return (
    <div>
      <button
        className="btn-edit"
        onClick={() => navigate(`/admin-dashboard/teacher/${_id}`)}
      >
        EDIT
      </button>
      <button className="btn-delete" onClick={() => handleDelete(_id)}>
        DELETE
      </button>
    </div>
  );
};

