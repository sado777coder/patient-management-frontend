import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";

function EditPatient() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    phone: "",
    email: ""
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const res = await API.get(`/patients/${id}`);
        setFormData(res.data.data);
      } catch (err) {
        console.error(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPatient();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/patients/${id}`, formData);
      setMessage("Patient updated!");

      setTimeout(() => navigate("/dashboard/patients"), 1000);
    } catch (err) {
      console.error(err.response?.data || err.message);
      setMessage("Update failed");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit Patient</h2>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <input name="firstName" value={formData.firstName} onChange={handleChange} style={{ display: "block", marginBottom: "10px" }} />
        <input name="lastName" value={formData.lastName} onChange={handleChange} style={{ display: "block", marginBottom: "10px" }} />

        <select name="gender" value={formData.gender} onChange={handleChange} style={{ display: "block", marginBottom: "10px" }}>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <input name="phone" value={formData.phone} onChange={handleChange} style={{ display: "block", marginBottom: "10px" }} />
        <input name="email" value={formData.email} onChange={handleChange} style={{ display: "block", marginBottom: "10px" }} />

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default EditPatient;