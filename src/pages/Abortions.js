import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Abortions() {
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [search, setSearch] = useState("");

  const fetchData = useCallback(async () => {
    try {
      const res = await API.get(
        `/maternityLifeCycle/abortions?page=${page}&limit=10`
      );
      setData(res.data.data || []);
      setPages(res.data.pagination?.pages || 1);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  }, [page]);

  const searchData = useCallback(async () => {
    if (!search.trim()) return fetchData();

    try {
      const res = await API.get(
        `/maternityLifeCycle/abortions/search?q=${search}`
      );
      setData(res.data.data || []);
      setPages(1);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  }, [search, fetchData]);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim()) searchData();
      else fetchData();
    }, 400);

    return () => clearTimeout(delay);
  }, [search, page, searchData, fetchData]);

  return (
    <div>
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h3>Abortions</h3>
        <button
          onClick={() =>
            navigate("/dashboard/maternityLifeCycle/abortions/create")
          }
        >
          + Add Abortion
        </button>
      </div>

      {/* SEARCH */}
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      <br /><br />

      {/* TABLE */}
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Date</th>
            <th>Type</th>
            <th>Gestational Age</th>
            <th>Complications</th>
          </tr>
        </thead>

        <tbody>
          {data.map((a) => (
            <tr key={a._id}>
              <td>
                {a.pregnancy?.patient
                  ? `${a.pregnancy.patient.firstName} ${a.pregnancy.patient.lastName}`
                  : "Unknown"}
              </td>
              <td>{new Date(a.date).toLocaleDateString()}</td>
              <td>{a.type}</td>
              <td>{a.gestationalAgeWeeks ?? "N/A"}</td>
              <td>{a.complications || "None"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINATION */}
      {!search && (
        <>
          <br />
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Prev
          </button>

          <span> Page {page} of {pages} </span>

          <button disabled={page === pages} onClick={() => setPage(page + 1)}>
            Next
          </button>
        </>
      )}
    </div>
  );
}

export default Abortions;