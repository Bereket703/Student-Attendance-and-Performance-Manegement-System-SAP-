import axios from "axios";
import { useNavigate } from "react-router-dom";

export const studentColumns = [
  {
    name: "S.No",
    selector: (row) => row.sno,
    width: "70px",
    center: true,
  },
  {
    name: "Full Name",
    selector: (row) => row.fullName,
    sortable: true,
  },
  {
    name: "Email",
    selector: (row) => row.email,
    sortable: true,
  },
  {
    name: "Gender",
    selector: (row) => row.gender,
    center: true,
  },
  {
    name: "Class",
    selector: (row) => row.className,
  },
  {
    name: "Profile",
    cell: (row) => (
      <img
        src={row.profileImage || "/default-avatar.png"}
        alt={row.fullName}
        width={40}
        height={40}
        style={{ borderRadius: "50%" }}
      />
    ),
    center: true,
  },
  {
    name: "Actions",
    cell: (row) => row.action,
    center: true,
  },
];

export const StudentButtons = ({ _id, onStudentDelete }) => {
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    try {
      const res = await axios.delete(`http://localhost:4000/api/student/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (res.data.success) {
        alert("Student deleted successfully");
        onStudentDelete(id);
      }
    } catch (error) {
      console.error("Delete student error:", error);
      alert("Failed to delete student");
    }
  };

  return (
    <div>
      <button className="btn-edit" onClick={() => navigate(`/admin-dashboard/student/${_id}`)}>
        EDIT
      </button>
      <button className="btn-view" onClick={() => navigate(`/admin-dashboard/student/${_id}`)}>
        VIEW
      </button>
      <button className="btn-delete" onClick={() => handleDelete(_id)}>
        DELETE
      </button>
    </div>
  );
};
