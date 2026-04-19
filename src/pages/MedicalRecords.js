import { useEffect, useState, useCallback } from "react";
import API from "../api/axios";

function MedicalRecords() {
  const [data, setData] = useState([]);
  const [editData, setEditData] = useState(null);
  const [createData, setCreateData] = useState({
    visit: "",
    diagnosis: "",
    notes: "",
  });

  const [visits, setVisits] = useState([]);

  // ================= FETCH =================
  const fetchData = useCallback(async () => {
    try {
      const res = await API.get("/records");
      setData(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchVisits = async () => {
    try {
      const res = await API.get("/visits");
      setVisits(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
    fetchVisits();
  }, [fetchData]);

  // ================= ACTIONS =================
  const handleCreate = async () => {
    try {
      await API.post("/records", createData);
      setCreateData({ visit: "", diagnosis: "", notes: "" });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete record?")) return;
    try {
      await API.delete(`/records/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async () => {
    try {
      await API.put(`/records/${editData._id}`, {
        diagnosis: editData.diagnosis,
        notes: editData.notes,
      });
      setEditData(null);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  // ================= HELPERS =================
  const getPatientName = (visit) => {
    if (!visit?.patient) return "N/A";
    return `${visit.patient.firstName || ""} ${visit.patient.lastName || ""}`;
  };

  // ================= UI =================
  return (
    <div style={{ padding: 20 }}>
      <h3>Medical Records</h3>

      {/* CREATE */}
      <div style={{ marginBottom: 20 }}>
        <h4>Add Record</h4>

        <select
          value={createData.visit}
          onChange={(e) =>
            setCreateData({ ...createData, visit: e.target.value })
          }
        >
          <option value="">Select Visit</option>
          {visits.map((v) => (
            <option key={v._id} value={v._id}>
              {getPatientName(v)}
            </option>
          ))}
        </select>

        <input
          placeholder="Diagnosis"
          value={createData.diagnosis}
          onChange={(e) =>
            setCreateData({ ...createData, diagnosis: e.target.value })
          }
        />

        <input
          placeholder="Notes"
          value={createData.notes}
          onChange={(e) =>
            setCreateData({ ...createData, notes: e.target.value })
          }
        />

        <button onClick={handleCreate}>➕ Add</button>
      </div>

      {/* TABLE */}
      <table border="1" cellPadding="8" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Diagnosis</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((r) => (
            <tr key={r._id}>
              <td>{getPatientName(r.visit)}</td>
              <td>{r.diagnosis}</td>
              <td>{r.createdBy?.name || "N/A"}</td>
              <td>{new Date(r.createdAt).toLocaleString()}</td>

              <td>
                <button onClick={() => setEditData(r)}>✏️</button>
                <button onClick={() => handleDelete(r._id)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* EDIT MODAL */}
      {editData && (
        <div style={{ background: "#0008", position: "fixed", inset: 0 }}>
          <div style={{ background: "#fff", padding: 20 }}>
            <h3>Edit Record</h3>

            <input
              value={editData.diagnosis}
              onChange={(e) =>
                setEditData({ ...editData, diagnosis: e.target.value })
              }
            />

            <input
              value={editData.notes || ""}
              onChange={(e) =>
                setEditData({ ...editData, notes: e.target.value })
              }
            />

            <button onClick={handleUpdate}>Save</button>
            <button onClick={() => setEditData(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MedicalRecords;