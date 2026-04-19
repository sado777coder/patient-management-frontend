import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Referrals() {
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
        `/maternityLifeCycle/referrals?page=${page}&limit=10`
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
        <h3>Referrals</h3>
        <button
          onClick={() =>
            navigate("/dashboard/maternityLifeCycle/referrals/create")
          }
        >
          + Add Referral
        </button>
      </div>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Referred To</th>
            <th>Reason</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {data.map((r) => (
            <tr key={r._id}>
              <td>
                {r.pregnancy?.patient
                  ? `${r.pregnancy.patient.firstName} ${r.pregnancy.patient.lastName}`
                  : "Unknown"}
              </td>
              <td>{r.referredTo}</td>
              <td>{r.reason}</td>
              <td>{new Date(r.referralDate).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
      <span> Page {page} of {pages} </span>
      <button disabled={page === pages} onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}

export default Referrals;