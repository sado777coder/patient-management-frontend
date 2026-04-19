import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function AntenatalVisits() {
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [search, setSearch] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [loading, setLoading] = useState(false);

  /* =========================
     FETCH DATA (PAGINATED)
  ========================= */
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);

      let url = `/maternity/antenatal-visits?page=${page}&limit=10`;

      if (from) url += `&from=${from}`;
      if (to) url += `&to=${to}`;

      const res = await API.get(url);

      setData(res.data.data || []);
      setPages(res.data.pagination?.pages || 1);
    } catch (err) {
      console.error(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  }, [page, from, to]);

  /* =========================
     SEARCH
  ========================= */
  const searchData = useCallback(async () => {
    if (!search.trim()) return fetchData();

    try {
      setLoading(true);

      const res = await API.get(
        `/maternity/antenatal-visits/search?q=${search}`
      );

      setData(res.data.data || []);
      setPages(1);
    } catch (err) {
      console.error(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  }, [search, fetchData]);

  /* =========================
     AUTO LOAD / DEBOUNCE
  ========================= */
  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim()) searchData();
      else fetchData();
    }, 400);

    return () => clearTimeout(delay);
  }, [search, page, from, to, searchData, fetchData]);

  return (
    <div>
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h3>Antenatal Visits</h3>

        {/* ✅ FIXED ROUTE */}
        <button
          onClick={() =>
            navigate("/dashboard/maternity/antenatal/create")
          }
        >
          + Add Visit
        </button>
      </div>

      <br />

      {/* SEARCH */}
      <input
        placeholder="Search patient..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      <br /><br />

      {/* DATE FILTER */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />

        <input
          type="date"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />

        <button onClick={fetchData}>Filter</button>
      </div>

      <br />

      {/* LOADING */}
      {loading && <p>Loading...</p>}

      {/* TABLE */}
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Date</th>
            <th>GA (Weeks)</th>
            <th>BP</th>
            <th>Weight</th>
            <th>FHR</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="6">No records found</td>
            </tr>
          ) : (
            data.map((v) => (
              <tr key={v._id}>
                <td>
                  {v.pregnancy?.patient
                    ? `${v.pregnancy.patient.firstName} ${v.pregnancy.patient.lastName}`
                    : "Unknown"}
                </td>

                <td>
                  {v.visitDate
                    ? new Date(v.visitDate).toLocaleDateString()
                    : "-"}
                </td>

                <td>{v.gestationalAgeWeeks || "-"}</td>
                <td>{v.bloodPressure || "-"}</td>
                <td>{v.weight || "-"}</td>
                <td>{v.fetalHeartRate || "-"}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <br />

      {/* PAGINATION */}
      {!search && (
        <div>
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Prev
          </button>

          Page {page} / {pages}

          <button
            disabled={page === pages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default AntenatalVisits;