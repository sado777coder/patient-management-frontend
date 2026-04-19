import { useState, useEffect } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function CreateAppointment() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    patient: "",
    doctor: "",
    date: "",
    reason: "",
  });

  const [message, setMessage] = useState("");

  const [patientSearch, setPatientSearch] = useState("");
  const [patientResults, setPatientResults] = useState([]);

  const [doctorSearch, setDoctorSearch] = useState("");
  const [doctorResults, setDoctorResults] = useState([]);

  // 🔽 PATIENT SEARCH (DEBOUNCED)
  useEffect(() => {
    const delay = setTimeout(async () => {
      if (!patientSearch.trim()) return setPatientResults([]);

      try {
        const res = await API.get(`/patients/search?q=${patientSearch}`);
        setPatientResults(res.data.data || []);
      } catch (err) {
        console.error(err);
      }
    }, 400);

    return () => clearTimeout(delay);
  }, [patientSearch]);

  // 🔽 DOCTOR SEARCH (DEBOUNCED)
  useEffect(() => {
    const delay = setTimeout(async () => {
      if (!doctorSearch.trim()) return setDoctorResults([]);

      try {
        const res = await API.get(
          `/users?role=doctor&q=${doctorSearch}`
        );
        setDoctorResults(res.data.data || []);
      } catch (err) {
        console.error(err);
      }
    }, 400);

    return () => clearTimeout(delay);
  }, [doctorSearch]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/appointments", form);
      setMessage("✅ Appointment created");

      setTimeout(() => navigate("/dashboard/appointments"), 1000);
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Error");
    }
  };

  return (
    <div>
      <h2>Create Appointment</h2>
      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>

        {/* PATIENT */}
        <input
          placeholder="Search patient..."
          value={patientSearch}
          onChange={(e) => setPatientSearch(e.target.value)}
        />

        {patientResults.length > 0 && (
          <div style={{ border: "1px solid #ccc", maxHeight: "150px", overflow: "auto" }}>
            {patientResults.map((p) => (
              <div
                key={p._id}
                onClick={() => {
                  setForm({ ...form, patient: p._id });
                  setPatientSearch(`${p.firstName} ${p.lastName}`);
                  setPatientResults([]);
                }}
                style={{ padding: "5px", cursor: "pointer" }}
              >
                {p.firstName} {p.lastName}
              </div>
            ))}
          </div>
        )}

        {/* DOCTOR */}
        <input
          placeholder="Search doctor..."
          value={doctorSearch}
          onChange={(e) => setDoctorSearch(e.target.value)}
        />

        {doctorResults.length > 0 && (
          <div style={{ border: "1px solid #ccc", maxHeight: "150px", overflow: "auto" }}>
            {doctorResults.map((d) => (
              <div
                key={d._id}
                onClick={() => {
                  setForm({ ...form, doctor: d._id });
                  setDoctorSearch(d.name);
                  setDoctorResults([]);
                }}
                style={{ padding: "5px", cursor: "pointer" }}
              >
                {d.name}
              </div>
            ))}
          </div>
        )}

        <input
          type="datetime-local"
          required
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <input
          placeholder="Reason"
          required
          onChange={(e) => setForm({ ...form, reason: e.target.value })}
        />

        <button>Create</button>
      </form>
    </div>
  );
}

export default CreateAppointment;