import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function CreateLabOrder() {
  const navigate = useNavigate();

  const [diagnoses, setDiagnoses] = useState([]);
  const [selectedDiagnosis, setSelectedDiagnosis] = useState("");

  const [tests, setTests] = useState("");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchDiagnoses = async () => {
      try {
        const res = await API.get("/diagnoses");
        setDiagnoses(res.data.data || []);
      } catch {
        setMessage("Failed to load diagnoses");
      }
    };

    fetchDiagnoses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedDiagnosis) {
      return setMessage("Select a diagnosis");
    }

    try {
      setLoading(true);

      await API.post("/lab-orders", {
        diagnosis: selectedDiagnosis,
        tests: tests.split(",").map((t) => t.trim()),
        notes,
      });

      navigate("/dashboard/lab-orders");
    } catch (err) {
      setMessage(err.response?.data?.message || "Error creating lab order");
    } finally {
      setLoading(false);
    }
  };

  const selectedDiagObj = diagnoses.find(d => d._id === selectedDiagnosis);

  return (
    <div>
      <h2>Create Lab Order</h2>

      {message && <p style={{ color: "red" }}>{message}</p>}

      <form onSubmit={handleSubmit}>
        <select
          value={selectedDiagnosis}
          onChange={(e) => setSelectedDiagnosis(e.target.value)}
        >
          <option value="">Select Diagnosis</option>
          {diagnoses.map((d) => (
            <option key={d._id} value={d._id}>
              {d.visit?.patient?.firstName} {d.visit?.patient?.lastName} - {d.diagnosis}
            </option>
          ))}
        </select>

        {selectedDiagObj && (
          <p>
            Patient: {selectedDiagObj.visit?.patient?.firstName}{" "}
            {selectedDiagObj.visit?.patient?.lastName}
          </p>
        )}

        <input
          placeholder="Tests (e.g CBC, Malaria)"
          value={tests}
          onChange={(e) => setTests(e.target.value)}
        />

        <textarea
          placeholder="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <button disabled={loading}>
          {loading ? "Creating..." : "Create"}
        </button>
      </form>
    </div>
  );
}

export default CreateLabOrder;