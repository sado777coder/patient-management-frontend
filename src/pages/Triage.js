import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Triage() {
  const navigate = useNavigate();

  const [triages, setTriages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [editData, setEditData] = useState(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");

  const fetchTriages = useCallback(async () => {
    try {
      const res = await API.get(`/triage?page=${page}&limit=10`);
      setTriages(res.data.data || []);
      setTotalPages(res.data.pages || 1); 
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  }, [page]);

  const searchTriages = useCallback(async () => {
    if (!search.trim()) return fetchTriages();

    try {
      const res = await API.get(`/triage/search?q=${search}`);
      setTriages(res.data.data || []);
      setTotalPages(1);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  }, [search, fetchTriages]);

  const deleteTriage = async (id) => {
    if (!window.confirm("Delete this triage?")) return;

    try {
      await API.delete(`/triage/${id}`);
      fetchTriages();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim()) searchTriages();
      else fetchTriages();
    }, 400);

    return () => clearTimeout(delay);
  }, [search, page, searchTriages, fetchTriages]);

  return (
    <div style={{ padding: "20px" }}>
      <h3>Triage Records</h3>

      <button onClick={() => navigate("/dashboard/triage/create")}>
        ➕ Add Triage
      </button>

      <br /><br />

      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      <br /><br />

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Priority</th>
            <th>Complaint</th>
            <th>Vitals</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {triages.map((t) => (
            <tr key={t._id}>
              <td>
                {t.visit?.patient
                  ? `${t.visit.patient.firstName} ${t.visit.patient.lastName}`
                  : "Unknown"}
              </td>

              <td>{t.priority || "N/A"}</td>
              <td>{t.complaint || "N/A"}</td>

              <td>
                Temp: {t.vitals?.temperature ?? "N/A"}°C <br />
                BP: {t.vitals?.bloodPressure ?? "N/A"}
              </td>

              <td>
                <button onClick={() => setSelected(t)}>View</button>
                <button onClick={() => setEditData(t)}>Edit</button>
                <button onClick={() => deleteTriage(t._id)} style={{ color: "red" }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {!search && (
        <div style={{ marginTop: "10px" }}>
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Prev
          </button>

          <span style={{ margin: "0 10px" }}>
            Page {page} of {totalPages}
          </span>

          <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default Triage;