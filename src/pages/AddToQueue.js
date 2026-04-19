import { useEffect, useState } from "react";
import API from "../api/axios";

function AddToQueue() {
  const [form, setForm] = useState({
    patientId: "",
    unitId: "",
    priority: 0,
  });

  const [patients, setPatients] = useState([]);
  const [units, setUnits] = useState([]);
  const [message, setMessage] = useState("");

  const fetchData = async () => {
  try {
    const [p, u] = await Promise.all([
      API.get("/patients"),
      API.get("/units"),
    ]);

    console.log("Units response:", u.data); 

    setPatients(p.data.data || []);
    setUnits(u.data.data || []);
  } catch (err) {
    console.error(err);
  }
};

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.patientId || !form.unitId) {
    return setMessage("❌ Select patient and unit");
  }

  try {
    await API.post("/queue", {
      ...form,
      priority: Number(form.priority),
    });

    setMessage("✅ Added to queue");

    //  reset form
    setForm({
      patientId: "",
      unitId: "",
      priority: 0,
    });

    //  clear message after delay
    setTimeout(() => {
      setMessage("");
    }, 3000);

  } catch (err) {
    setMessage(err.response?.data?.message || "❌ Failed");
  }
};
  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Patient to Queue</h2>

      {message && <p>{message}</p>}

      {/* Patient Dropdown */}
      <select
        value={form.patientId}
        onChange={(e) =>
          setForm({ ...form, patientId: e.target.value })
        }
      >
        <option value="">Select Patient</option>
        {patients.map((p) => (
          <option key={p._id} value={p._id}>
            {p.firstName} {p.lastName}
          </option>
        ))}
      </select>

      {/* Unit Dropdown */}
      <select
        value={form.unitId}
        onChange={(e) =>
          setForm({ ...form, unitId: e.target.value })
        }
      >
        <option value="">Select Unit</option>
        {units.map((u) => (
          <option key={u._id} value={u._id}>
            {u.name}
          </option>
        ))}
      </select>

      {/* Priority */}
      <select
        value={form.priority}
        onChange={(e) =>
          setForm({ ...form, priority: e.target.value })
        }
      >
        <option value={0}>🟢 Normal</option>
        <option value={1}>🟡 Urgent</option>
        <option value={2}>🔴 Critical</option>
      </select>

      <button>Add</button>
    </form>
  );
}

export default AddToQueue;