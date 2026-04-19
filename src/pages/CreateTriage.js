import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function CreateTriage() {
  const navigate = useNavigate();

  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    visit: "",
    complaint: "",
    priority: "medium",
    temperature: "",
    bloodPressure: "",
    heartRate: "",
    respiratoryRate: "",
    pulse: "",
    oxygenSaturation: "",
    weight: "",
    height: ""
  });

  // FETCH VISITS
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

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        visit: formData.visit,
        complaint: formData.complaint,
        priority: formData.priority,
        vitals: {
          temperature: Number(formData.temperature) || undefined,
          bloodPressure: formData.bloodPressure,
          heartRate: Number(formData.heartRate) || undefined,
          respiratoryRate: Number(formData.respiratoryRate) || undefined,
          pulse: Number(formData.pulse) || undefined,
          oxygenSaturation: Number(formData.oxygenSaturation) || undefined,
          weight: Number(formData.weight) || undefined,
          height: Number(formData.height) || undefined
        }
      };

      await API.post("/triage", payload);

      setMessage("✅ Triage created successfully");

      setTimeout(() => {
        navigate("/dashboard/triage");
      }, 1000);

    } catch (err) {
      console.error(err.response?.data || err.message);
      setMessage(err.response?.data?.message || "❌ Failed to create triage");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Create Triage</h3>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>

        <select
          value={formData.visit}
          onChange={(e) =>
            setFormData({ ...formData, visit: e.target.value })
          }
          required
        >
          <option value="">Select Visit</option>
          {visits.map((v) => (
            <option key={v._id} value={v._id}>
              {v.patient?.firstName} {v.patient?.lastName}
            </option>
          ))}
        </select>

        <input
          placeholder="Complaint"
          value={formData.complaint}
          onChange={(e) =>
            setFormData({ ...formData, complaint: e.target.value })
          }
          required
        />

        <select
          value={formData.priority}
          onChange={(e) =>
            setFormData({ ...formData, priority: e.target.value })
          }
        >
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
          <option value="critical">critical</option>
        </select>

        <h4>Vitals</h4>

        <input placeholder="Temperature" type="number"
          onChange={(e) =>
            setFormData({ ...formData, temperature: e.target.value })
          }
        />

        <input placeholder="Blood Pressure (120/80)"
          onChange={(e) =>
            setFormData({ ...formData, bloodPressure: e.target.value })
          }
        />

        <input placeholder="Heart Rate"
          onChange={(e) =>
            setFormData({ ...formData, heartRate: e.target.value })
          }
        />

        <input placeholder="Respiratory Rate"
          onChange={(e) =>
            setFormData({ ...formData, respiratoryRate: e.target.value })
          }
        />

        <input placeholder="Pulse"
          onChange={(e) =>
            setFormData({ ...formData, pulse: e.target.value })
          }
        />

        <input placeholder="Oxygen Saturation"
          onChange={(e) =>
            setFormData({ ...formData, oxygenSaturation: e.target.value })
          }
        />

        <input placeholder="Weight"
          onChange={(e) =>
            setFormData({ ...formData, weight: e.target.value })
          }
        />

        <input placeholder="Height"
          onChange={(e) =>
            setFormData({ ...formData, height: e.target.value })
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

export default CreateTriage;