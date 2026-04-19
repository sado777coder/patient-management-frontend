import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Pregnancies() {
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchData();
  }, [page, search]);

  const fetchData = async () => {
    try {
      const url = search
        ? `/patients/search?q=${search}`
        : `/maternity/pregnancies?page=${page}&limit=10`;

      const res = await API.get(url);

      if (search) {
        setData(res.data.data || []);
        setPages(1);
      } else {
        setData(res.data.data || []);
        setPages(res.data.pagination?.pages || 1);
      }
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div>
      <h3>Pregnancies</h3>

      {/* SEARCH */}
      <input
        placeholder="Search by name or registration number"
        value={search}
        onChange={(e) => {
          setPage(1);
          setSearch(e.target.value);
        }}
      />

      <br /><br />

      <button onClick={() => navigate("/dashboard/maternity/pregnancies/create")}>
        ➕ New Pregnancy
      </button>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Gravida</th>
            <th>Para</th>
            <th>Status</th>
            <th>Risk</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((p) => (
            <tr key={p._id}>
              <td>
                {p.patient
                  ? `${p.patient.firstName} ${p.patient.lastName}`
                  : `${p.firstName} ${p.lastName}`}
              </td>
              <td>{p.gravida ?? "-"}</td>
              <td>{p.para ?? "-"}</td>
              <td>{p.status ?? "-"}</td>
              <td>{p.riskLevel ?? "-"}</td>
              <td>
                {p._id && (
                  <>
                    <button
                      onClick={() =>
                        navigate(`/dashboard/maternity/pregnancies/${p._id}/timeline`)
                      }
                    >
                      Timeline
                    </button>

                    {" "}

                    <button
                      onClick={() =>
                        navigate(`/dashboard/maternity/pregnancies/${p._id}/summary`)
                      }
                    >
                      Summary
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINATION */}
      {!search && (
        <div style={{ marginTop: "10px" }}>
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            ⬅ Prev
          </button>

          <span style={{ margin: "0 10px" }}>
            Page {page} of {pages}
          </span>

          <button disabled={page === pages} onClick={() => setPage(page + 1)}>
            Next ➡
          </button>
        </div>
      )}
    </div>
  );
}

export default Pregnancies;