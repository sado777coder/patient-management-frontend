import { useEffect, useState } from "react";
import API from "../api/axios";

function Queue() {
  const [unitId, setUnitId] = useState("");
  const [units, setUnits] = useState([]); 
  const [queue, setQueue] = useState([]);
  const [current, setCurrent] = useState(null);

  //  Fetch units once
  useEffect(() => {
    const loadUnits = async () => {
      try {
        const res = await API.get("/units");
        setUnits(res.data.data || []);
      } catch (err) {
        console.error("Failed to load units", err);
      }
    };

    loadUnits();
  }, []);

  const fetchQueue = async () => {
    if (!unitId) return;

    try {
      const res = await API.get(`/queue/${unitId}`);
      setQueue(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  //  Auto refresh every 5 seconds
  useEffect(() => {
    fetchQueue();

    const interval = setInterval(fetchQueue, 5000);
    return () => clearInterval(interval);
  }, [unitId]);

  const handleNext = async () => {
    if (!unitId) return alert("Select a unit first");

    try {
      const res = await API.patch(`/queue/next/${unitId}`);
      setCurrent(res.data.data);
      fetchQueue();
    } catch (err) {
      alert("No patients waiting");
    }
  };

  const getPriorityBadge = (priority) => {
    if (priority === 2) return "🔴 Critical";
    if (priority === 1) return "🟡 Urgent";
    return "🟢 Normal";
  };

  return (
    <div>
      <h2>Queue Management</h2>

      {/*  UNIT DROPDOWN */}
      <select
        value={unitId}
        onChange={(e) => setUnitId(e.target.value)}
      >
        <option value="">Select Unit</option>
        {units.map((u) => (
          <option key={u._id} value={u._id}>
            {u.name}
          </option>
        ))}
      </select>

      <button onClick={fetchQueue}>Load</button>
      <button onClick={handleNext}>Call Next</button>

      {/*  NOW SERVING */}
      {current && (
        <div style={{ background: "#000", color: "#fff", padding: 10, marginTop: 10 }}>
          <h3>Now Serving:</h3>
          <h1>
            {current.patient?.firstName} {current.patient?.lastName}
          </h1>
        </div>
      )}

      {/*  QUEUE TABLE */}
      <table border="1" cellPadding="10" style={{ marginTop: 10 }}>
        <thead>
          <tr>
            <th>#</th>
            <th>Patient</th>
            <th>Priority</th>
          </tr>
        </thead>

        <tbody>
          {queue.length === 0 ? (
            <tr>
              <td colSpan="3">No patients in queue</td>
            </tr>
          ) : (
            queue.map((q, index) => (
              <tr key={q._id}>
                <td>{index + 1}</td>
                <td>
                  {q.patient?.firstName} {q.patient?.lastName}
                </td>
                <td>{getPriorityBadge(q.priority)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Queue;