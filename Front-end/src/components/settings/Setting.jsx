import React, { useState } from "react";
import axios from "axios";

const Settings = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  // handle input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        "http://localhost:4000/api/admin/update",
        formData,
        
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
        
      );

      if (res.data.success) {
        setMessage("Profile updated successfully ✅");
      }
    } catch (error) {
      console.error("Update error:", error.response || error);
      setMessage("Update failed ❌");
    }
  };

  return (
    <div className="settings-page">
      <h2>Admin Settings</h2>

      <form onSubmit={handleSubmit} className="settings-form">
        <div>
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter full name"
            value={formData.fullName}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>New Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter new password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Update</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default Settings;
