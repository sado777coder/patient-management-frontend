import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function CreateDiagnosis() {
  const navigate = useNavigate();

  const [visits, setVisits] = useState([]);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    visit: "",
    diagnosis: "",
    symptoms: "",
    signs: "",
    notes: ""
  });

  useEffect(() => {
    const fetchVisits = async () => {
      try {
        const res = await API.get("/visits");
        setVisits(res.data.data || []);
      } catch (err) {
        console.error(err.response?.data || err.message);
      }
    };

    fetchVisits();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/diagnoses", formData);

      setMessage("✅ Diagnosis created");

      setTimeout(() => {
        navigate("/dashboard/diagnoses");
      }, 1000);

    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Create Diagnosis</h3>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <select
          required
          value={formData.visit}
          onChange={(e) =>
            setFormData({ ...formData, visit: e.target.value })
          }
        >
          <option value="">Select Visit</option>
          {visits.map((v) => (
            <option key={v._id} value={v._id}>
              {v.patient?.firstName} {v.patient?.lastName}
            </option>
          ))}
        </select>

        <input
          placeholder="Diagnosis"
          required
          value={formData.diagnosis}
          onChange={(e) =>
            setFormData({ ...formData, diagnosis: e.target.value })
          }
        />

        <input
          placeholder="Symptoms"
          value={formData.symptoms}
          onChange={(e) =>
            setFormData({ ...formData, symptoms: e.target.value })
          }
        />

        <input
          placeholder="Signs"
          value={formData.signs}
          onChange={(e) =>
            setFormData({ ...formData, signs: e.target.value })
          }
        />

        <textarea
          placeholder="Notes"
          value={formData.notes}
          onChange={(e) =>
            setFormData({ ...formData, notes: e.target.value })
          }
        />

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default CreateDiagnosis;