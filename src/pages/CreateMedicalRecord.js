import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function CreateMedicalRecord() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    visit: "",
    diagnosis: "",
    treatmentPlan: "",
    notes: "",
  });

  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/records", form);
      setMessage("Created successfully");
      setTimeout(() => navigate("/records"), 1000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Medical Record</h2>

      <input
        placeholder="Visit ID"
        onChange={(e) => setForm({ ...form, visit: e.target.value })}
      />

      <input
        placeholder="Diagnosis"
        onChange={(e) => setForm({ ...form, diagnosis: e.target.value })}
      />

      <textarea
        placeholder="Treatment Plan"
        onChange={(e) =>
          setForm({ ...form, treatmentPlan: e.target.value })
        }
      />

      <textarea
        placeholder="Notes"
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
      />

      <button>Create</button>

      <p>{message}</p>
    </form>
  );
}

export default CreateMedicalRecord;