import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function CreatePrescription() {
  const navigate = useNavigate();

  const [visits, setVisits] = useState([]);
  const [diagnoses, setDiagnoses] = useState([]);
  const [medications, setMedications] = useState([]);

  const [formData, setFormData] = useState({
    visit: "",
    diagnosis: ""
  });

  const [medList, setMedList] = useState([]);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // FETCH DATA
  useEffect(() => {
    const fetchData = async () => {
      try {
        const v = await API.get("/visits");
        const d = await API.get("/diagnoses");
        const m = await API.get("/medications");

        setVisits(v.data.data || []);
        setDiagnoses(d.data.data || []);
        setMedications(m.data.data || []);
      } catch (err) {
        setMessage("❌ Failed to load data");
      }
    };

    fetchData();
  }, []);

  // ADD MED
  const addMedication = () => {
    setMedList([
      ...medList,
      { medication: "", dosage: "", frequency: "", duration: "" },
    ]);
  };

  const updateMed = (index, field, value) => {
    const updated = [...medList];
    updated[index][field] = value;
    setMedList(updated);
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.visit || !formData.diagnosis) {
      return setMessage("❌ Visit and Diagnosis required");
    }

    try {
      setLoading(true);

      await API.post("/prescriptions", {
        visit: formData.visit,
        diagnosis: formData.diagnosis,
        medications: medList,
      });

      setMessage("✅ Prescription created");

      setTimeout(() => {
        navigate("/dashboard/prescriptions");
      }, 1000);

    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Create Prescription</h3>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>

        {/* VISIT */}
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

        {/* FIXED DIAGNOSIS FILTER */}
        <select
          value={formData.diagnosis}
          onChange={(e) =>
            setFormData({ ...formData, diagnosis: e.target.value })
          }
        >
          <option value="">Select Diagnosis</option>
          {diagnoses
            .filter(d => d.visit?._id?.toString() === formData.visit)
            .map((d) => (
              <option key={d._id} value={d._id}>
                {d.diagnosis}
              </option>
            ))}
        </select>

        <br /><br />

        <button type="button" onClick={addMedication}>
          ➕ Add Medication
        </button>

        {medList.map((med, i) => (
          <div key={i} style={{ marginTop: "10px" }}>
            <select onChange={(e) => updateMed(i, "medication", e.target.value)}>
              <option>Select Drug</option>
              {medications.map((m) => (
                <option key={m._id} value={m._id}>
                  {m.name}
                </option>
              ))}
            </select>

            <input
              placeholder="Dosage"
              onChange={(e) => updateMed(i, "dosage", e.target.value)}
            />

            <input
              placeholder="Frequency"
              onChange={(e) => updateMed(i, "frequency", e.target.value)}
            />

            <input
              placeholder="Duration"
              onChange={(e) => updateMed(i, "duration", e.target.value)}
            />
          </div>
        ))}

        <br />

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Create"}
        </button>
      </form>
    </div>
  );
}

export default CreatePrescription;