import { useEffect, useState } from "react";
import API from "../api/axios";

function Beds() {
  const [beds, setBeds] = useState([]);
  const [form, setForm] = useState({ ward: "", bedNumber: "" });
  const [message, setMessage] = useState("");

  // ✅ AUTO CLEAR MESSAGE
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [message]);

  const fetchBeds = async () => {
    const res = await API.get("/beds");
    setBeds(res.data.data || []);
  };

  useEffect(() => {
    fetchBeds();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      setMessage("");

      await API.post("/beds", form);

      setMessage("✅ Bed created");
      setForm({ ward: "", bedNumber: "" });

      fetchBeds();
    } catch (err) {
      setMessage("❌ Failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this bed?")) return;

    await API.delete(`/beds/${id}`);
    fetchBeds();
  };

  return (
    <div className="p-6">
      <h2>Ward Bed Management</h2>

      {/* CREATE */}
      <form onSubmit={handleCreate} className="flex gap-2 mb-4">
        <input
          placeholder="Ward"
          value={form.ward}
          onChange={(e) =>
            setForm({ ...form, ward: e.target.value })
          }
        />

        <input
          placeholder="Bed Number"
          value={form.bedNumber}
          onChange={(e) =>
            setForm({ ...form, bedNumber: e.target.value })
          }
        />

        <button>Create</button>
      </form>

      {message && (
  <p className="mb-2 text-sm text-green-600">
    {message}
  </p>
)}

      {/* TABLE */}
      <table border="1" cellPadding="8" width="100%">
        <thead>
          <tr>
            <th>Ward</th>
            <th>Bed</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {beds.map((b) => (
            <tr key={b._id}>
              <td>{b.ward}</td>
              <td>{b.bedNumber}</td>
              <td>
                {b.isOccupied ? "🔴 Occupied" : "🟢 Available"}
              </td>

              <td>
                <button onClick={() => handleDelete(b._id)}>
                  ❌
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Beds;