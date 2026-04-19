import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function LabResults() {
  const navigate = useNavigate();

  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(null);
  const [editData, setEditData] = useState(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchResults = useCallback(async () => {
    const res = await API.get(`/lab-results?page=${page}&limit=10`);
    setResults(res.data.data || []);
    setTotalPages(res.data.meta?.pages || 1);
  }, [page]);

  useEffect(() => {
    fetchResults();
  }, [fetchResults]);

  const handleUpdate = async () => {
    await API.put(`/lab-results/${editData._id}`, editData);
    setEditData(null);
    fetchResults();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Lab Results</h3>

      <button onClick={() => navigate("/dashboard/lab-results/create")}>
        ➕ Add Lab Result
      </button>

      <table border="1" cellPadding="8" style={{ width: "100%", marginTop: "10px" }}>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Test</th>
            <th>Result</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {results.map((r) => (
            <tr key={r._id}>
              <td>
                {r.labOrder?.diagnosis?.visit?.patient?.firstName}{" "}
                {r.labOrder?.diagnosis?.visit?.patient?.lastName}
              </td>
              <td>{r.testName}</td>
              <td>{r.result}</td>
              <td>₵{(r.amount / 100).toFixed(2)}</td>

              <td>
                <button onClick={() => setSelected(r)}>👁</button>
                <button onClick={() => setEditData(r)}>✏️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
        <span> Page {page} of {totalPages} </span>
        <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
      </div>

      {/* VIEW */}
      {selected && (
        <div style={{ background: "#0008", position: "fixed", inset: 0 }}>
          <div style={{ background: "#fff", padding: 20 }}>
            <h3>Details</h3>
            <p>Test: {selected.testName}</p>
            <p>Result: {selected.result}</p>

            <button onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}

      {/* EDIT */}
      {editData && (
        <div style={{ background: "#0008", position: "fixed", inset: 0 }}>
          <div style={{ background: "#fff", padding: 20 }}>
            <h3>Edit Lab Result</h3>

            <input
              value={editData.testName}
              onChange={(e) =>
                setEditData({ ...editData, testName: e.target.value })
              }
            />

            <input
              value={editData.result}
              onChange={(e) =>
                setEditData({ ...editData, result: e.target.value })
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

export default LabResults;