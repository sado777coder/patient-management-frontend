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
  const [loading, setLoading] = useState(false);

  const storedUser = localStorage.getItem("user");

  let currentUser = null;

  try {
    currentUser = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    currentUser = null;
  }

  const isSuperAdmin = currentUser?.role === "super_admin";
  const isHospitalAdmin = currentUser?.role === "admin";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      await API.post("/auth/register", form);

      setMessage("User created successfully.");

      setTimeout(() => {
        navigate("/dashboard/users");
      }, 1000);
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
          "Error creating user."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isSuperAdmin && !isHospitalAdmin) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Create User</h2>

        <p style={{ color: "red" }}>
          You are not authorized to create users.
        </p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>Create User</h2>

      <p style={styles.info}>
        {isSuperAdmin
          ? "Create a hospital administrator."
          : "Create a staff member for your hospital."}
      </p>

      {message && (
        <div style={styles.message}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={styles.form}>
        <label>Full Name</label>

        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Temporary Password</label>

        <input
          name="password"
          type="password"
          placeholder="Minimum 8 characters"
          value={form.password}
          onChange={handleChange}
          minLength={8}
          required
        />

        <label>Role</label>

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          required
        >
          <option value="">Select Role</option>

          {isSuperAdmin && (
            <option value="admin">
              Hospital Administrator
            </option>
          )}

          {isHospitalAdmin && (
            <>
              <option value="record_officer">
                Record Officer
              </option>

              <option value="doctor">
                Doctor
              </option>

              <option value="physician_assistant">
                Physician Assistant
              </option>

              <option value="nurse">
                Nurse
              </option>

              <option value="pharmacist">
                Pharmacist
              </option>

              <option value="midwife">
                Midwife
              </option>

              <option value="lab_technician">
                Lab Technician
              </option>

              <option value="revenue_officer">
                Revenue Officer
              </option>
            </>
          )}
        </select>

        <p style={styles.note}>
          The new user will be required to change the temporary
          password after their first login.
        </p>

        <div style={styles.buttons}>
          <button
            type="button"
            onClick={() => navigate("/dashboard/users")}
            style={styles.cancel}
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            style={styles.submit}
          >
            {loading ? "Creating..." : "Create User"}
          </button>
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "600px",
    margin: "0 auto",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    background: "#fff",
    padding: "25px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },

  info: {
    color: "#555",
  },

  message: {
    padding: "12px",
    marginBottom: "15px",
    background: "#eef7ee",
    border: "1px solid #b7ddb7",
    borderRadius: "6px",
  },

  note: {
    fontSize: "13px",
    color: "#666",
  },

  buttons: {
    display: "flex",
    gap: "10px",
    marginTop: "15px",
  },

  cancel: {
    flex: 1,
    background: "#6c757d",
  },

  submit: {
    flex: 2,
    background: "#007bff",
  },
};

export default CreateUser;