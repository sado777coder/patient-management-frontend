import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function CreateVisit() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    patient: "",
    doctor: "",
    type: "outpatient",
    visitDate: "",
    notes: ""
  });

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const pRes = await API.get("/patients");
        const dRes = await API.get("/users?role=doctor");

        setPatients(pRes.data.data || []);
        setDoctors(dRes.data.data || []);
      } catch (err) {
        console.error("FETCH ERROR:", err);
        setMessage("Failed to load data");
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.patient) {
      return setMessage("Patient is required");
    }

    if (!formData.visitDate) {
      return setMessage("Visit date is required");
    }

    try {
      const payload = {
        patient: formData.patient,
        type: formData.type,
        visitDate: new Date(formData.visitDate).toISOString(),
      };

      if (formData.doctor) payload.doctor = formData.doctor;
      if (formData.notes) payload.notes = formData.notes;

      console.log("SENDING:", payload);

      await API.post("/visits", payload);

      setMessage("✅ Visit created successfully");

      // RESET FORM
      setFormData({
        patient: "",
        doctor: "",
        type: "outpatient",
        visitDate: "",
        notes: ""
      });

      setTimeout(() => {
        navigate("/dashboard/visits");
      }, 1000);

    } catch (err) {
      console.error("FULL ERROR:", err.response?.data || err.message);

      setMessage(
        err.response?.data?.message ||
        JSON.stringify(err.response?.data) ||
        "❌ Error creating visit"
      );
    }
  };

  return (
    <div>
      <h3>Create Visit</h3>

      {message && <p style={{ color: "red" }}>{message}</p>}

      <form onSubmit={handleSubmit}>

        <select name="patient" value={formData.patient} onChange={handleChange}>
          <option value="">Select Patient</option>
          {patients.map(p => (
            <option key={p._id} value={p._id}>
              {p.firstName} {p.lastName}
            </option>
          ))}
        </select>

        <select name="doctor" value={formData.doctor} onChange={handleChange}>
          <option value="">No Doctor</option>
          {doctors.map(d => (
            <option key={d._id} value={d._id}>
              {d.name}
            </option>
          ))}
        </select>

        <select name="type" value={formData.type} onChange={handleChange}>
          <option value="outpatient">Outpatient</option>
          <option value="inpatient">Inpatient</option>
          <option value="emergency">Emergency</option>
        </select>

        <input
          type="datetime-local"
          name="visitDate"
          value={formData.visitDate}
          onChange={handleChange}
        />

        <textarea
          name="notes"
          placeholder="Notes"
          value={formData.notes}
          onChange={handleChange}
        />

        <button type="submit">Create Visit</button>
      </form>
    </div>
  );
}

export default CreateVisit;