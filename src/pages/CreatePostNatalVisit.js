import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function CreatePostnatalVisit() {
  const navigate = useNavigate();

  const [pregnancies, setPregnancies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    pregnancy: "",
    visitDate: "",
    motherCondition: "",
    bloodPressure: "",
    temperature: "",
    complications: "",
    notes: ""
  });

  // FETCH PREGNANCIES
  useEffect(() => {
    const fetchPregnancies = async () => {
      try {
        const res = await API.get("/maternity/pregnancies");
        setPregnancies(res.data.data || []);
      } catch (err) {
        console.error(err.response?.data || err.message);
      }
    };

    fetchPregnancies();
  }, []);

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        ...formData,
        temperature: Number(formData.temperature) || undefined
      };

      await API.post("/maternityLifeCycle/postnatal-visits", payload);

      setMessage("✅ Postnatal visit recorded");

      setTimeout(() => {
       navigate("/dashboard/maternityLifeCycle/postnatal");
      }, 1000);

    } catch (err) {
      console.error(err.response?.data || err.message);
      setMessage(err.response?.data?.message || "❌ Failed to save");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Create Postnatal Visit</h3>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>

        <select
          value={formData.pregnancy}
          onChange={(e) =>
            setFormData({ ...formData, pregnancy: e.target.value })
          }
          required
        >
          <option value="">Select Pregnancy</option>
          {pregnancies.map((p) => (
            <option key={p._id} value={p._id}>
              {p.patient?.firstName} {p.patient?.lastName}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={formData.visitDate}
          onChange={(e) =>
            setFormData({ ...formData, visitDate: e.target.value })
          }
          required
        />

        <input
          placeholder="Mother Condition"
          value={formData.motherCondition}
          onChange={(e) =>
            setFormData({ ...formData, motherCondition: e.target.value })
          }
        />

        <input
          placeholder="Blood Pressure (120/80)"
          value={formData.bloodPressure}
          onChange={(e) =>
            setFormData({ ...formData, bloodPressure: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Temperature (°C)"
          value={formData.temperature}
          onChange={(e) =>
            setFormData({ ...formData, temperature: e.target.value })
          }
        />

        <input
          placeholder="Complications"
          value={formData.complications}
          onChange={(e) =>
            setFormData({ ...formData, complications: e.target.value })
          }
        />

        <textarea
          placeholder="Notes"
          value={formData.notes}
          onChange={(e) =>
            setFormData({ ...formData, notes: e.target.value })
          }
        />

        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save"}
        </button>

      </form>
    </div>
  );
}

export default CreatePostnatalVisit;