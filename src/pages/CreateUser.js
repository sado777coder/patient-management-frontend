import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function CreateUser() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", form);

      setMessage("User created successfully");

      setTimeout(() => {
        navigate("/dashboard/users");
      }, 1000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error creating user");
    }
  };

  return (
    <div>
      <h2>Create User</h2>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Full Name"
          required
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Email"
          type="email"
          required
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          placeholder="Password"
          type="password"
          required
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <select
          required
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="">Select Role</option>

          <option value="record_officer">Record Officer</option>
          <option value="doctor">Doctor</option>
          <option value="physician_assistant">Physician Assistant</option>
          <option value="nurse">Nurse</option>
          <option value="pharmacist">Pharmacist</option>
          <option value="midwife">Midwife</option>
          <option value="lab_technician">Lab Technician</option>
          <option value="revenue_officer">Revenue Officer</option>

          {/* Only useful if super_admin */}
          <option value="admin">Admin</option>
        </select>

        <button type="submit">Create User</button>
      </form>
    </div>
  );
}

export default CreateUser;