import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Diagnoses() {
  const navigate = useNavigate();

  const [diagnoses, setDiagnoses] = useState([]);
  const [selected, setSelected] = useState(null);
  const [editData, setEditData] = useState(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");

  const fetchDiagnoses = useCallback(async () => {
    setLoading(true);
    try {
      const res = await API.get(`/diagnoses?page=${page}&limit=10`);
      setDiagnoses(res.data.data || []);
      setTotalPages(res.data.pages || 1);
    } catch (err) {
      console.error(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  }, [page]);

  const searchDiagnoses = useCallback(async () => {
    if (!search.trim()) return fetchDiagnoses();

    try {
      const res = await API.get(`/diagnoses/search?q=${search}`);
      setDiagnoses(res.data.data || []);
      setTotalPages(1);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  }, [search, fetchDiagnoses]);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim()) searchDiagnoses();
      else fetchDiagnoses();
    }, 400);

    return () => clearTimeout(delay);
  }, [search, page, searchDiagnoses, fetchDiagnoses]);

  const handleUpdate = async () => {
    try {
      const payload = {
        diagnosis: editData.diagnosis,
        symptoms: editData.symptoms,
        notes: editData.notes,
      };

      await API.put(`/diagnoses/${editData._id}`, payload);

      setEditData(null);
      fetchDiagnoses();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  if (loading) return <p>Loading diagnoses...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h3>Diagnoses</h3>

      {/* ADD DIAGNOSIS BUTTON */}
      <button onClick={() => navigate("/dashboard/diagnoses/create")}>
         ➕ Add Diagnosis
      </button>

      {/* SEARCH */}
      <div style={{ marginTop: "10px" }}>
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {/* TABLE */}
      <table border="1" cellPadding="8" style={{ marginTop: "10px", width: "100%" }}>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Diagnosis</th>
            <th>Symptoms</th>
            <th>Signs</th>
            <th>Diagnosed By</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {diagnoses.map((d) => (
            <tr key={d._id}>
              <td>
                {d.visit?.patient?.firstName} {d.visit?.patient?.lastName}
              </td>

              <td>{d.diagnosis}</td>
              <td>{d.symptoms}</td>
              <td>{d.signs || "N/A"}</td>
              <td>{d.diagnosedBy?.name || "N/A"}</td>

              <td>
                <button onClick={() => setSelected(d)}>👁</button>
                <button onClick={() => setEditData(d)}>✏️</button>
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

          <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
            Next
          </button>
        </div>
      )}

      {/* VIEW MODAL */}
      {selected && (
        <div style={{ background: "#0008", position: "fixed", inset: 0 }}>
          <div style={{ background: "#fff", padding: 20 }}>
            <h3>Details</h3>
            <p><b>Diagnosis:</b> {selected.diagnosis}</p>
            <p><b>Symptoms:</b> {selected.symptoms}</p>
            <p><b>Notes:</b> {selected.notes || "N/A"}</p>

            <button onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editData && (
        <div style={{ background: "#0008", position: "fixed", inset: 0 }}>
          <div style={{ background: "#fff", padding: 20 }}>
            <h3>Edit Diagnosis</h3>

            <input
              placeholder="Diagnosis"
              value={editData.diagnosis}
              onChange={(e) =>
                setEditData({ ...editData, diagnosis: e.target.value })
              }
            />

            <input
              placeholder="Symptoms"
              value={editData.symptoms}
              onChange={(e) =>
                setEditData({ ...editData, symptoms: e.target.value })
              }
            />

            <textarea
              placeholder="Notes"
              value={editData.notes || ""}
              onChange={(e) =>
                setEditData({ ...editData, notes: e.target.value })
              }
            />

            <div style={{ marginTop: "10px" }}>
              <button onClick={handleUpdate}>Save</button>
              <button onClick={() => setEditData(null)} style={{ marginLeft: "10px" }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Diagnoses;