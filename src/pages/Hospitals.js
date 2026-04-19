import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Hospitals() {
  const navigate = useNavigate();

  const [hospitals, setHospitals] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchHospitals = async () => {
    try {
      const res = await API.get(`/admin/hospitals?page=${page}&limit=10`);
      setHospitals(res.data.data || []);
      setTotalPages(res.data.meta?.pages || 1);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const deleteHospital = async (id) => {
    if (!window.confirm("Delete this hospital?")) return;

    try {
      await API.delete(`/admin/hospitals/${id}`);
      fetchHospitals();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchHospitals();
  }, [page]);

  return (
    <div style={{ padding: "20px" }}>
      <h3>Hospitals</h3>

      <button onClick={() => navigate("/dashboard/hospitals/create")}>
        ➕ Add Hospital
      </button>

      <br /><br />

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Code</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {hospitals.map((h) => (
            <tr key={h._id}>
              <td>{h.name}</td>
              <td>{h.code}</td>
              <td>{h.phone || "N/A"}</td>
              <td>{h.email || "N/A"}</td>
              <td>
                <button onClick={() => navigate(`/dashboard/hospitals/edit/${h._id}`)}>
                  Edit
                </button>
                <button onClick={() => deleteHospital(h._id)} style={{ color: "red" }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />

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
  );
}

export default Hospitals;