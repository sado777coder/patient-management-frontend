import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function CreateHospital() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    address: "",
    phone: "",
    email: "",
    admin: {
      name: "",
      email: "",
      password: "",
    },
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleHospitalChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAdminChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      admin: {
        ...prev.admin,
        [name]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      await API.post("/admin/hospitals", formData);

      setMessage("Hospital and hospital admin created successfully.");

      setTimeout(() => {
        navigate("/dashboard/hospitals");
      }, 1000);
    } catch (err) {
      console.error(err.response?.data || err.message);

      setMessage(
        err.response?.data?.message ||
          "Failed to create hospital."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Create Hospital</h2>

      {message && (
        <div style={styles.message}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={styles.form}>
        <h3>Hospital Information</h3>

        <label>Hospital Name</label>
        <input
          name="name"
          placeholder="Hospital Name"
          value={formData.name}
          onChange={handleHospitalChange}
          required
        />

        <label>Hospital Code</label>
        <input
          name="code"
          placeholder="e.g. GH-ACC-001"
          value={formData.code}
          onChange={handleHospitalChange}
          required
        />

        <label>Address</label>
        <input
          name="address"
          placeholder="Hospital Address"
          value={formData.address}
          onChange={handleHospitalChange}
        />

        <label>Phone</label>
        <input
          name="phone"
          placeholder="Hospital Phone"
          value={formData.phone}
          onChange={handleHospitalChange}
        />

        <label>Email</label>
        <input
          name="email"
          type="email"
          placeholder="Hospital Email"
          value={formData.email}
          onChange={handleHospitalChange}
        />

        <hr />

        <h3>First Hospital Administrator</h3>

        <label>Admin Name</label>
        <input
          name="name"
          placeholder="Admin Full Name"
          value={formData.admin.name}
          onChange={handleAdminChange}
          required
        />

        <label>Admin Email</label>
        <input
          name="email"
          type="email"
          placeholder="Admin Email"
          value={formData.admin.email}
          onChange={handleAdminChange}
          required
        />

        <label>Temporary Password</label>
        <input
          name="password"
          type="password"
          placeholder="Minimum 8 characters"
          value={formData.admin.password}
          onChange={handleAdminChange}
          minLength={8}
          required
        />

        <p style={styles.note}>
          The administrator will be required to change this password
          after the first login.
        </p>

        <div style={styles.buttons}>
          <button
            type="button"
            onClick={() => navigate("/dashboard/hospitals")}
            style={styles.cancelButton}
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            style={styles.saveButton}
          >
            {loading ? "Creating..." : "Create Hospital"}
          </button>
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "700px",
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

  cancelButton: {
    flex: 1,
    background: "#6c757d",
  },

  saveButton: {
    flex: 2,
    background: "#007bff",
  },
};

export default CreateHospital;