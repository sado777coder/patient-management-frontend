import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Units() {
  const [units, setUnits] = useState([]);
  const navigate = useNavigate();

  const fetchUnits = async () => {
    try {
      const res = await API.get("/units");
      setUnits(res?.data?.data || []);
    } catch (err) {
      console.error("Failed to fetch units", err);
    }
  };

  useEffect(() => {
    fetchUnits();
  }, []);

  return (
    <div>
      <h2>Units</h2>

      <button onClick={() => navigate("/dashboard/units/create")}>
        + Add Unit
      </button>

      <ul>
        {units.length === 0 ? (
          <p>No units found</p>
        ) : (
          units.map((u) => (
            <li key={u._id}>
              {u.name} ({u.code}) -{" "}
              {u.isActive ? "Active" : "Inactive"}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default Units;