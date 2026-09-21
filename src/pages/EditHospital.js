import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";

function EditHospital() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    address: "",
    phone: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [message, setMessage] = useState("");

  const fetchHospital = async () => {
    try {
      setFetching(true);

      const res = await API.get(`/admin/hospitals/${id}`);

      setFormData(res.data.data);
    } catch (err) {
      console.error(err.response?.data || err.message);

      setMessage(
        err.response?.data?.message ||
          "Failed to load hospital."
      );
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchHospital();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      await API.put(`/admin/hospitals/${id}`, {
        name: formData.name,
        address: formData.address,
        phone: formData.phone,
        email: formData.email,
      });

      setMessage("Hospital updated successfully.");

      setTimeout(() => {
        navigate("/dashboard/hospitals");
      }, 1000);
    } catch (err) {
      console.error(err.response?.data || err.message);

      setMessage(
        err.response?.data?.message ||
          "Failed to update hospital."
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div style={{ padding: "20px" }}>Loading hospital...</div>;
  }

  return (
    <div style={styles.container}>
      <h2>Edit Hospital</h2>

      {message && (
        <div style={styles.message}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={styles.form}>
        <label>Hospital Name</label>

        <input
          name="name"
          value={formData.name || ""}
          onChange={handleChange}
          required
        />

        <label>Hospital Code</label>

        <input
          value={formData.code || ""}
          disabled
          style={styles.disabled}
        />

        <small style={styles.help}>
          Hospital code cannot be changed.
        </small>

        <label>Address</label>

        <input
          name="address"
          value={formData.address || ""}
          onChange={handleChange}
        />

        <label>Phone</label>

        <input
          name="phone"
          value={formData.phone || ""}
          onChange={handleChange}
        />

        <label>Email</label>

        <input
          name="email"
          type="email"
          value={formData.email || ""}
          onChange={handleChange}
        />

        <div style={styles.buttons}>
          <button
            type="button"
            onClick={() => navigate("/dashboard/hospitals")}
            style={styles.cancel}
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            style={styles.save}
          >
            {loading ? "Updating..." : "Update Hospital"}
          </button>
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "650px",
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

  disabled: {
    background: "#eee",
    cursor: "not-allowed",
  },

  help: {
    color: "#666",
    marginBottom: "10px",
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

  save: {
    flex: 2,
    background: "#007bff",
  },
};

export default EditHospital;