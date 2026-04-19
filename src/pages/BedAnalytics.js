import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function BedAnalytics() {
  const navigate = useNavigate();

  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();

  const [data, setData] = useState(null);

  const [month, setMonth] = useState(currentMonth);
  const [year, setYear] = useState(currentYear);

  const [loading, setLoading] = useState(false);

  const fetchAnalytics = async (m = month, y = year) => {
    try {
      setLoading(true);

      const res = await API.get(
        `/analytics/bed-occupancy?month=${m}&year=${y}`
      );

      setData(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // LOAD ON FIRST MOUNT
  useEffect(() => {
    fetchAnalytics(currentMonth, currentYear);
  }, []);

  const handleReset = () => {
    setMonth(currentMonth);
    setYear(currentYear);

    // fetch immediately
    fetchAnalytics(currentMonth, currentYear);
  };

  if (!data && loading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Bed Occupancy Analytics</h2>
        <button onClick={() => navigate(-1)}>✖ Close</button>
      </div>

      {/* FILTER */}
      <div style={{ margin: "15px 0", display: "flex", gap: "10px", alignItems: "center" }}>
        <select
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
        >
          {[...Array(12)].map((_, i) => (
            <option key={i} value={i + 1}>
              {new Date(0, i).toLocaleString("default", { month: "long" })}
            </option>
          ))}
        </select>

        <input
          type="number"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          style={{ width: "90px" }}
        />

        {/* SEARCH */}
        <button onClick={() => fetchAnalytics()} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>

        {/* RESET */}
        <button onClick={handleReset}>
          Reset
        </button>
      </div>

      {/* STATS */}
      {data && (
        <>
          <div>
            <p><b>Total Beds:</b> {data.totalBeds}</p>
            <p><b>Occupied Beds:</b> {data.occupiedBeds}</p>
            <p><b>Available Beds:</b> {data.availableBeds}</p>
            <p>
              <b>Occupancy Rate:</b>{" "}
              {Number(data.occupancyRate || 0).toFixed(2)}%
            </p>
            <p>
              <b>Average Length of Stay:</b>{" "}
              {Number(data.averageLengthOfStay || 0).toFixed(2)} days
            </p>
          </div>

          <h3 style={{ marginTop: "20px" }}>Ward Breakdown</h3>

          <table border="1" cellPadding="10" width="100%">
            <thead>
              <tr>
                <th>Ward</th>
                <th>Total Beds</th>
                <th>Occupied</th>
                <th>Available</th>
                <th>Occupancy Rate</th>
              </tr>
            </thead>

            <tbody>
              {data.wardBreakdown.map((w, i) => (
                <tr key={i}>
                  <td>{w.ward}</td>
                  <td>{w.totalBeds}</td>
                  <td>{w.occupiedBeds}</td>
                  <td>{w.availableBeds}</td>
                  <td>{Number(w.occupancyRate || 0).toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default BedAnalytics;