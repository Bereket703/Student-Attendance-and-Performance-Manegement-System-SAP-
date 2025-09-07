import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUsersCog,
  FaClipboardList,
  FaBook,
  FaCog,
  FaSignOutAlt
} from "react-icons/fa";


const AdminSidebar = () => {
  return (
    <div className="admin-sidebar">
      <div className="top-header">
       <h3>XStudent Attendance and Performance</h3>
     </div>


      <NavLink to="/admin-dashboard" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} end>
        <FaTachometerAlt /><span>Admin Dashboard</span>
      </NavLink>

      <NavLink to="/admin-dashboard/users" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
        <FaUsersCog /><span>Manage Users</span>
      </NavLink>

      <NavLink to="/admin-dashboard/students" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
        <FaUserGraduate /><span>Manage Students</span>
      </NavLink>

      <NavLink to="/admin-dashboard/teacher" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
        <FaChalkboardTeacher /><span>Manage Teachers</span>
      </NavLink>

      <NavLink to="/admin-dashboard/course" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
        <FaBook /><span>Manage Courses</span>
      </NavLink>

      <NavLink to="/admin-dashboard/attendance" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
        <FaClipboardList /><span>Manage Attendance Reports</span>
      </NavLink>



      <NavLink to="/admin-dashboard/setting" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
        <FaCog /><span>Settings</span>
      </NavLink>

<div
  className="logout"
  onClick={() => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
  }}
  style={{ cursor: "pointer" }}
>
  <FaSignOutAlt />
  <span>Logout</span>
</div>


    </div>
  );
};

export default AdminSidebar;
