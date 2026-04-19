import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Visits() {
  const [visits, setVisits] = useState([]);
  const [filteredVisits, setFilteredVisits] = useState([]);
  const [selectedVisit, setSelectedVisit] = useState(null);
  const navigate = useNavigate();

  const [typeFilter, setTypeFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  const fetchVisits = useCallback(async (pageNumber = page) => {
    try {
      const res = await API.get(`/visits?page=${pageNumber}&limit=${limit}`);

      setVisits(res.data.data || []);
      setFilteredVisits(res.data.data || []);

      setPage(res.data.meta?.page || 1);
      setTotalPages(res.data.meta?.pages || 1);
    } catch (err) {
      console.log(err);
    }
  }, [page, limit]);

  useEffect(() => {
    fetchVisits(page);
  }, [fetchVisits, page]);

  useEffect(() => {
    let data = [...visits];

    if (typeFilter) {
      data = data.filter((v) => v.type === typeFilter);
    }

    if (dateFilter) {
      data = data.filter(
        (v) =>
          new Date(v.visitDate).toLocaleDateString("en-CA") === dateFilter
      );
    }

    setFilteredVisits(data);
  }, [typeFilter, dateFilter, visits]);

  const handleDelete = async (id) => {
    try {
      await API.delete(`/visits/${id}`);
      fetchVisits(page);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>

      {/* HEADER (ONLY ONCE) */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>All Visits</h2>

        <button
          onClick={() => navigate("/dashboard/visits/create")}
          style={{
            padding: "8px 12px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            cursor: "pointer"
          }}
        >
          ➕ Add Visit
        </button>
      </div>

      {/* FILTERS */}
      <div style={{ marginBottom: "10px" }}>
        <select onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="">All Types</option>
          <option value="outpatient">Outpatient</option>
          <option value="inpatient">Inpatient</option>
          <option value="emergency">Emergency</option>
        </select>

        <input
          type="date"
          onChange={(e) => setDateFilter(e.target.value)}
        />

        <button onClick={() => fetchVisits(page)}>Refresh</button>
      </div>

      {/* TABLE */}
      <table border="1">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Type</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredVisits.map((v) => (
            <tr key={v._id}>
              <td>
                {v.patient?.firstName} {v.patient?.lastName}
              </td>
              <td>{v.doctor?.name || "N/A"}</td>
              <td>{v.type}</td>
              <td>{new Date(v.visitDate).toLocaleDateString()}</td>

              <td>
                <button onClick={() => setSelectedVisit(v)}>👁 View</button>

                <button onClick={() => navigate(`/dashboard/visits/edit/${v._id}`)}>
                  ✏️ Edit
                </button>

                <button onClick={() => handleDelete(v._id)}>
                  🗑 Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div>
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>

        <span> Page {page} of {totalPages} </span>

        <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>

      {/* MODAL */}
      {selectedVisit && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.5)",
        }}>
          <div style={{
            background: "#fff",
            padding: "20px",
            margin: "100px auto",
            width: "400px",
          }}>
            <h3>Visit Details</h3>

            <p><b>Patient:</b> {selectedVisit.patient?.firstName}</p>
            <p><b>Doctor:</b> {selectedVisit.doctor?.name || "N/A"}</p>
            <p><b>Type:</b> {selectedVisit.type}</p>
            <p><b>Date:</b> {new Date(selectedVisit.visitDate).toLocaleString()}</p>
            <p><b>Notes:</b> {selectedVisit.notes}</p>

            <button onClick={() => setSelectedVisit(null)}>
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Visits;