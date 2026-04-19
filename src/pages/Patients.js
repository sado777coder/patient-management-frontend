import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Patients() {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  // FETCH
  const fetchPatients = useCallback(async () => {
    setLoading(true);
    try {
      const res = await API.get(`/patients?page=${page}&limit=5`);
      setPatients(res.data.data || []);
      setTotalPages(res.data.meta?.pages || 1);
    } catch (err) {
      console.error(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  }, [page]);

  // SEARCH
  const searchPatients = useCallback(async () => {
    if (!search.trim()) return fetchPatients();

    try {
      const res = await API.get(`/patients/search?q=${search}`);
      setPatients(res.data.data || []);
      setTotalPages(1);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  }, [search, fetchPatients]);

  // DELETE
  const deletePatient = async (id) => {
    if (!window.confirm("Are you sure you want to archive this patient?")) return;

    try {
      await API.delete(`/patients/${id}`);
      setMessage("Patient archived");
      fetchPatients();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  // RESET
  const resetPatients = () => {
    setSearch("");
    setPage(1);
    fetchPatients();
  };

  // EFFECT
  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim()) searchPatients();
      else fetchPatients();
    }, 400);

    return () => clearTimeout(delay);
  }, [search, page, searchPatients, fetchPatients]);

  if (loading) return <p>Loading patients...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Patients</h2>

      <button onClick={() => navigate("/dashboard/create-patient")}>
        ➕ Add Patient
      </button>

      {message && <p>{message}</p>}

      {/* SEARCH */}
      <div style={{ margin: "10px 0" }}>
        <input
          placeholder="Search patients..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          style={{ padding: "8px", width: "300px" }}
        />

        <button onClick={resetPatients}>Reset</button>
      </div>

      {/* TABLE */}
      <table border="1" cellPadding="8" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>Created By</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((p) => (
            <tr key={p._id}>
              <td>{p.firstName} {p.lastName}</td>
              <td>{p.gender}</td>
              <td>{p.phone}</td>

              <td>
                {p.createdBy
                  ? (p.createdBy.firstName || p.createdBy.lastName)
                    ? `${p.createdBy.firstName || ""} ${p.createdBy.lastName || ""}`.trim()
                    : p.createdBy.email || "Unknown"
                  : "N/A"}
              </td>

              <td>
                <button onClick={() => navigate(`/dashboard/patients/${p._id}`)}>
                  View
                </button>

                <button onClick={() => navigate(`/dashboard/edit-patient/${p._id}`)}>
                  Edit
                </button>

                <button
                  onClick={() => deletePatient(p._id)}
                  style={{ color: "red" }}
                >
                  Archive
                </button>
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
    </div>
  );
}

export default Patients;