import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

function PregnancySummary() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchSummary = async () => {
      try {
        const res = await API.get(`/maternity/pregnancies/${id}/summary`);

        console.log("SUMMARY:", res.data);

        const payload = res.data?.data || res.data;

        setData(payload);
      } catch (err) {
        console.error("Summary error:", err.response?.data || err.message);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!data) return <p>No summary data available</p>;

  return (
    <div>
      {/*  CLOSE BUTTON */}
      <button onClick={() => navigate("/dashboard/maternity/pregnancies")}>
        ⬅ Close
      </button>

      <h3>Summary</h3>

      <p>Pregnancy Status: {data?.pregnancy?.status || "N/A"}</p>

      <p>
        Antenatal Visits: {data?.statistics?.antenatalVisits ?? 0}
      </p>

      <p>
        Postnatal Visits: {data?.statistics?.postnatalVisits ?? 0}
      </p>
    </div>
  );
}

export default PregnancySummary;