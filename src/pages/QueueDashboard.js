import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function QueueDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState([]);

  const fetchStats = async () => {
    try {
      const res = await API.get("/queue/dashboard/queue");
      setStats(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      {/* HEADER WITH CLOSE */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>🏥 Live Queue Dashboard</h1>

        <button onClick={() => navigate(-1)}>
          ✖ Close
        </button>
      </div>

      {/* QUEUE CARDS */}
      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        {stats.map((s, i) => (
          <div
            key={i}
            style={{
              padding: 20,
              background: "#007bff",
              color: "#fff",
              borderRadius: 10,
              minWidth: 150,
              textAlign: "center",
            }}
          >
            <h3>{s.name}</h3>
            <h1>{s.count}</h1>
            <p>Waiting</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default QueueDashboard;