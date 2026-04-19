import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Deliveries() {
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    fetchData();
  }, [page]);

  const fetchData = async () => {
    try {
      const res = await API.get(
        `/maternity/deliveries?page=${page}&limit=10`
      );
      setData(res.data.data || []);
      setPages(res.data.pagination?.pages || 1);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h3>Deliveries</h3>
        <button
          onClick={() =>
            navigate("/dashboard/maternity/deliveries/create")
          }
        >
          + Add Delivery
        </button>
      </div>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Date</th>
            <th>Type</th>
            <th>Gender</th>
            <th>Baby Weight</th>
          </tr>
        </thead>

        <tbody>
          {data.map((d) => (
            <tr key={d._id}>
              <td>
                {d.pregnancy?.patient
                  ? `${d.pregnancy.patient.firstName} ${d.pregnancy.patient.lastName}`
                  : "Unknown"}
              </td>
              <td>{new Date(d.deliveryDate).toLocaleDateString()}</td>
              <td>{d.type}</td>
              <td>{d.babyGender || "N/A"}</td>
              <td>{d.babyWeight ?? "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
      Page {page} of {pages}
      <button disabled={page === pages} onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}

export default Deliveries;