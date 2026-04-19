import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function WardView() {
  const navigate = useNavigate();
  const [beds, setBeds] = useState([]);

  useEffect(() => {
    API.get("/beds").then((res) => setBeds(res.data.data || []));
  }, []);

  return (
    <div className="p-6">
      {/* HEADER WITH CLOSE */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2 className="text-xl mb-4">Ward View</h2>

        <button onClick={() => navigate(-1)}>
          ✖ Close
        </button>
      </div>

      {/* BEDS GRID */}
      <div className="grid grid-cols-6 gap-3">
        {beds.map((b) => (
          <div
            key={b._id}
            className={`p-4 rounded-xl text-center cursor-pointer shadow
              ${b.isOccupied ? "bg-red-200" : "bg-green-200"}`}
            onClick={() =>
              alert(
                b.isOccupied
                  ? "Occupied Bed"
                  : `Assign patient to Bed ${b.bedNumber}`
              )
            }
          >
            <p className="font-bold">{b.ward}</p>
            <p>Bed {b.bedNumber}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WardView;