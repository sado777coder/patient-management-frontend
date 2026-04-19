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
    email: ""
  });

  const [message, setMessage] = useState("");

  const fetchHospital = async () => {
    try {
      const res = await API.get(`/admin/hospitals/${id}`);
      setFormData(res.data.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchHospital();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/admin/hospitals/${id}`, formData);
      setMessage("✅ Updated successfully");

      setTimeout(() => {
        navigate("/dashboard/hospitals");
      }, 1000);

    } catch (err) {
      console.error(err.response?.data || err.message);
      setMessage("❌ Update failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Edit Hospital</h3>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Hospital Name"
          value={formData.name || ""}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
        />

        <input
          placeholder="Hospital Code"
          value={formData.code || ""}
          onChange={(e) =>
            setFormData({ ...formData, code: e.target.value })
          }
        />

        <input
          placeholder="Address"
          value={formData.address || ""}
          onChange={(e) =>
            setFormData({ ...formData, address: e.target.value })
          }
        />

        <input
          placeholder="Phone"
          value={formData.phone || ""}
          onChange={(e) =>
            setFormData({ ...formData, phone: e.target.value })
          }
        />

        <input
          placeholder="Email"
          value={formData.email || ""}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
        />

        <br /><br />

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default EditHospital;