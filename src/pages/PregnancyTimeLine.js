import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

function PregnancyTimeline() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [timeline, setTimeline] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchTimeline = async () => {
      try {
        const res = await API.get(`/maternity/pregnancies/${id}/timeline`);

        console.log("TIMELINE:", res.data);

        const payload =
          res.data?.timeline ||
          res.data?.data ||
          res.data ||
          [];

        setTimeline(Array.isArray(payload) ? payload : []);
      } catch (err) {
        console.error("Timeline error:", err.response?.data || err.message);
        setTimeline([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTimeline();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (timeline.length === 0) return <p>No timeline data</p>;

  return (
    <div>
      {/*  CLOSE BUTTON */}
      <button onClick={() => navigate("/dashboard/maternity/pregnancies")}>
        ⬅ Close
      </button>

      <h3>Pregnancy Timeline</h3>

      <ul>
        {timeline.map((t, i) => (
          <li key={i}>
            <strong>{t?.event || "Unknown Event"}</strong> -{" "}
            {t?.date
              ? new Date(t.date).toLocaleString()
              : "No date"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PregnancyTimeline;