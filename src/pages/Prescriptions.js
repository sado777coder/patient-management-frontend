import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Prescriptions() {
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null);
  const [editData, setEditData] = useState(null);
  const [medications, setMedications] = useState([]);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");

  // ================= FETCH =================
  const fetchData = useCallback(async () => {
    try {
      const res = await API.get(`/prescriptions?page=${page}&limit=10`);
      setData(res.data.data || []);
      setTotalPages(res.data.meta?.pages || 1);
    } catch (err) {
      console.error(err);
    }
  }, [page]);

  const fetchMedications = async () => {
    try {
      const res = await API.get("/medications");
      setMedications(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const searchData = useCallback(async () => {
    if (!search.trim()) return fetchData();

    try {
      const res = await API.get(`/prescriptions/search?q=${search}`);
      setData(res.data.data || []);
      setTotalPages(1);
    } catch (err) {
      console.error(err);
    }
  }, [search, fetchData]);

  useEffect(() => {
    fetchMedications();
  }, []);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim()) searchData();
      else fetchData();
    }, 400);

    return () => clearTimeout(delay);
  }, [search, page, searchData, fetchData]);

  // ================= HELPERS =================
  const getMedicationName = (id) => {
    const med = medications.find((m) => m._id === id);
    return med ? med.name : "Unknown Drug";
  };

  const getDoctorName = (p) => {
    if (!p.prescribedBy) return "N/A";

    return (
      p.prescribedBy.name ||
      `${p.prescribedBy.firstName || ""} ${p.prescribedBy.lastName || ""}`.trim() ||
      "N/A"
    );
  };

  // ================= ACTIONS =================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this prescription?")) return;

    try {
      await API.delete(`/prescriptions/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async () => {
    try {
      await API.put(`/prescriptions/${editData._id}`, {
        medications: editData.medications,
      });

      setEditData(null);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const addMedication = () => {
    setEditData({
      ...editData,
      medications: [
        ...(editData.medications || []),
        { medication: "", dosage: "", frequency: "", duration: "" },
      ],
    });
  };

  const removeMedication = (index) => {
    const updated = [...editData.medications];
    updated.splice(index, 1);
    setEditData({ ...editData, medications: updated });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Prescriptions</h3>

      {/* ADD BUTTON */}
      <button onClick={() => navigate("/dashboard/prescriptions/create")}>
        ➕ Add Prescription
      </button>

      <br /><br />

      {/* SEARCH */}
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      {/* TABLE */}
      <table border="1" cellPadding="8" style={{ marginTop: "10px", width: "100%" }}>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Medications</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((p) => (
            <tr key={p._id}>
              <td>
                {p.visit?.patient?.firstName}{" "}
                {p.visit?.patient?.lastName}
              </td>

              <td>{getDoctorName(p)}</td>

              <td>
                {p.medications?.map((m, i) => (
                  <div key={i}>
                    💊 {getMedicationName(m.medication)} — {m.dosage} |{" "}
                    {m.frequency} | {m.duration}
                  </div>
                ))}
              </td>

              <td>
                <button onClick={() => setSelected(p)}>👁</button>
                <button onClick={() => setEditData(p)}>✏️</button>
                <button onClick={() => handleDelete(p._id)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINATION */}
      {!search && (
        <div style={{ marginTop: "20px" }}>
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Prev
          </button>

          <span> Page {page} of {totalPages} </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}

      {/* VIEW MODAL */}
      {selected && (
        <div style={{ background: "#0008", position: "fixed", inset: 0 }}>
          <div style={{ background: "#fff", padding: 20 }}>
            <h3>Prescription Details</h3>

            <p>
              Patient: {selected.visit?.patient?.firstName}{" "}
              {selected.visit?.patient?.lastName}
            </p>

            <p>Doctor: {getDoctorName(selected)}</p>

            {selected.medications?.map((m, i) => (
              <p key={i}>
                💊 {getMedicationName(m.medication)} — {m.dosage} |{" "}
                {m.frequency} | {m.duration}
              </p>
            ))}

            <button onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editData && (
        <div style={{ background: "#0008", position: "fixed", inset: 0 }}>
          <div style={{ background: "#fff", padding: 20 }}>
            <h3>Edit Prescription</h3>

            {editData.medications?.map((m, i) => (
              <div key={i} style={{ marginBottom: "10px" }}>
                <select
                  value={m.medication}
                  onChange={(e) => {
                    const updated = [...editData.medications];
                    updated[i].medication = e.target.value;
                    setEditData({ ...editData, medications: updated });
                  }}
                >
                  <option value="">Select Drug</option>
                  {medications.map((med) => (
                    <option key={med._id} value={med._id}>
                      {med.name}
                    </option>
                  ))}
                </select>

                <input
                  placeholder="Dosage"
                  value={m.dosage}
                  onChange={(e) => {
                    const updated = [...editData.medications];
                    updated[i].dosage = e.target.value;
                    setEditData({ ...editData, medications: updated });
                  }}
                />

                <input
                  placeholder="Frequency"
                  value={m.frequency}
                  onChange={(e) => {
                    const updated = [...editData.medications];
                    updated[i].frequency = e.target.value;
                    setEditData({ ...editData, medications: updated });
                  }}
                />

                <input
                  placeholder="Duration"
                  value={m.duration}
                  onChange={(e) => {
                    const updated = [...editData.medications];
                    updated[i].duration = e.target.value;
                    setEditData({ ...editData, medications: updated });
                  }}
                />

                <button onClick={() => removeMedication(i)}>🗑</button>
              </div>
            ))}

            <button onClick={addMedication}>➕ Add Medication</button>

            <div style={{ marginTop: "10px" }}>
              <button onClick={handleUpdate}>Save</button>
              <button
                onClick={() => setEditData(null)}
                style={{ marginLeft: "10px" }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Prescriptions;