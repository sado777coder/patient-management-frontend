import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";

function EditVisit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    type: "",
    visitDate: "",
    notes: "",
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchVisit = async () => {
      try {
        const res = await API.get(`/visits/${id}`);
        const data = res.data.data;

        setFormData({
          type: data.type || "",
          visitDate: data.visitDate?.split("T")[0] || "",
          notes: data.notes || "",
        });
      } catch (err) {
        console.error(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVisit();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/visits/${id}`, formData);
      setMessage("Visit updated!");

      setTimeout(() => navigate("/dashboard/visits"), 1000);
    } catch (err) {
      console.error(err.response?.data || err.message);
      setMessage("Update failed");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit Visit</h2>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          style={{ display: "block", marginBottom: "10px" }}
        >
          <option value="outpatient">Outpatient</option>
          <option value="inpatient">Inpatient</option>
          <option value="emergency">Emergency</option>
        </select>

        <input
          type="date"
          name="visitDate"
          value={formData.visitDate}
          onChange={handleChange}
          style={{ display: "block", marginBottom: "10px" }}
        />

        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Notes"
          style={{ display: "block", marginBottom: "10px" }}
        />

        <button type="submit">Update Visit</button>
      </form>
    </div>
  );
}

export default EditVisit;