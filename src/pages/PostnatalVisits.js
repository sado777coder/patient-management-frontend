import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function PostnatalVisits() {
  const navigate = useNavigate();

  const [visits, setVisits] = useState([]);

  useEffect(() => {
    fetchVisits();
  }, []);

  const fetchVisits = async () => {
    try {
      const res = await API.get("/maternityLifeCycle/postnatal-visits");
      setVisits(res.data.data || []);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Postnatal Visits</h3>

      <button onClick={() => navigate("/dashboard/maternityLifeCycle/postnatal/create")}>
        ➕ Add Postnatal Visit
      </button>

      <br /><br />

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Date</th>
            <th>Condition</th>
            <th>BP</th>
            <th>Temp</th>
            <th>Complications</th>
          </tr>
        </thead>

        <tbody>
          {visits.map((v) => (
            <tr key={v._id}>
              <td>
                {v.pregnancy?.patient
                  ? `${v.pregnancy.patient.firstName} ${v.pregnancy.patient.lastName}`
                  : "Unknown"}
              </td>

              <td>{new Date(v.visitDate).toLocaleDateString()}</td>
              <td>{v.motherCondition || "N/A"}</td>
              <td>{v.bloodPressure || "N/A"}</td>
              <td>{v.temperature ?? "N/A"}°C</td>
              <td>{v.complications || "None"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PostnatalVisits;