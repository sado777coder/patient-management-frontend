import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function CreateAbortion() {
  const navigate = useNavigate();

  const [pregnancies, setPregnancies] = useState([]);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    pregnancy: "",
    date: "",
    type: "", 
    gestationalAgeWeeks: "",
    complications: "",
    notes: ""
  });

  /* =========================
     FETCH PREGNANCIES
  ========================= */
  useEffect(() => {
    API.get("/maternity/pregnancies")
      .then(res => setPregnancies(res.data.data || []))
      .catch(err => console.error(err.response?.data || err.message));
  }, []);

  /* =========================
     SUBMIT
  ========================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...formData,
        gestationalAgeWeeks: formData.gestationalAgeWeeks
          ? Number(formData.gestationalAgeWeeks)
          : undefined
      };

      await API.post("/maternityLifeCycle/abortions", payload);

      setMessage("✅ Abortion recorded successfully");

      setTimeout(() => {
        navigate("/dashboard/maternityLifeCycle/abortions");
      }, 800);

    } catch (err) {
      console.error(err.response?.data || err.message);
      setMessage(err.response?.data?.message || "❌ Error saving abortion");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Create Abortion</h3>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>

        {/* Pregnancy */}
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
              {p.patient
                ? `${p.patient.firstName} ${p.patient.lastName}`
                : "Unknown"}
            </option>
          ))}
        </select>

        <br /><br />

        {/* Date */}
        <input
          type="date"
          value={formData.date}
          onChange={(e) =>
            setFormData({ ...formData, date: e.target.value })
          }
          required
        />

        <br /><br />

        {/* Type (REQUIRED) */}
        <select
          value={formData.type}
          onChange={(e) =>
            setFormData({ ...formData, type: e.target.value })
          }
          required
        >
          <option value="">Select Type</option>
          <option value="spontaneous">Spontaneous</option>
          <option value="induced">Induced</option>
        </select>

        <br /><br />

        {/* Gestational Age */}
        <input
          type="number"
          placeholder="Gestational Age (weeks)"
          value={formData.gestationalAgeWeeks}
          onChange={(e) =>
            setFormData({ ...formData, gestationalAgeWeeks: e.target.value })
          }
        />

        <br /><br />

        {/* Complications */}
        <input
          placeholder="Complications"
          value={formData.complications}
          onChange={(e) =>
            setFormData({ ...formData, complications: e.target.value })
          }
        />

        <br /><br />

        {/* Notes */}
        <textarea
          placeholder="Notes"
          value={formData.notes}
          onChange={(e) =>
            setFormData({ ...formData, notes: e.target.value })
          }
        />

        <br /><br />

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default CreateAbortion;