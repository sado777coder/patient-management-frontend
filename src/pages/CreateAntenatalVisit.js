import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function CreateAntenatalVisit() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    pregnancy: "",
    visitDate: "",
    gestationalAgeWeeks: "",
    bloodPressure: "",
    weight: "",
    fetalHeartRate: "",
    notes: "",
  });

  const [pregnancies, setPregnancies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  /* =========================
     LOAD PREGNANCIES
  ========================= */
  useEffect(() => {
    const fetchPregnancies = async () => {
      try {
        const res = await API.get("/maternity/pregnancies");
        setPregnancies(res.data.data || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchPregnancies();
  }, []);

  /* =========================
     HANDLE SUBMIT (POST)
  ========================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.pregnancy || !form.visitDate) {
      return setMessage("❌ Pregnancy and Date are required");
    }

    try {
      setLoading(true);

      await API.post("/maternity/antenatal-visits", {
        ...form,
        gestationalAgeWeeks: Number(form.gestationalAgeWeeks),
        weight: Number(form.weight),
        fetalHeartRate: Number(form.fetalHeartRate),
      });

      setMessage("✅ Visit recorded successfully");

      // reset form
      setForm({
        pregnancy: "",
        visitDate: "",
        gestationalAgeWeeks: "",
        bloodPressure: "",
        weight: "",
        fetalHeartRate: "",
        notes: "",
      });

      // redirect after short delay
      setTimeout(() => {
        navigate("/dashboard/maternity/antenatal");
      }, 1500);

    } catch (err) {
      setMessage(
        err.response?.data?.message || "❌ Failed to record visit"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Record Antenatal Visit</h2>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        {/* Pregnancy */}
        <select
          value={form.pregnancy}
          onChange={(e) =>
            setForm({ ...form, pregnancy: e.target.value })
          }
        >
          <option value="">Select Pregnancy</option>
          {pregnancies.map((p) => (
            <option key={p._id} value={p._id}>
              {p.patient?.firstName} {p.patient?.lastName}
            </option>
          ))}
        </select>

        <br /><br />

        {/* Visit Date */}
        <input
          type="date"
          value={form.visitDate}
          onChange={(e) =>
            setForm({ ...form, visitDate: e.target.value })
          }
        />

        <br /><br />

        {/* GA */}
        <input
          placeholder="Gestational Age (weeks)"
          value={form.gestationalAgeWeeks}
          onChange={(e) =>
            setForm({ ...form, gestationalAgeWeeks: e.target.value })
          }
        />

        <br /><br />

        {/* BP */}
        <input
          placeholder="Blood Pressure (e.g 120/80)"
          value={form.bloodPressure}
          onChange={(e) =>
            setForm({ ...form, bloodPressure: e.target.value })
          }
        />

        <br /><br />

        {/* Weight */}
        <input
          placeholder="Weight (kg)"
          value={form.weight}
          onChange={(e) =>
            setForm({ ...form, weight: e.target.value })
          }
        />

        <br /><br />

        {/* FHR */}
        <input
          placeholder="Fetal Heart Rate"
          value={form.fetalHeartRate}
          onChange={(e) =>
            setForm({ ...form, fetalHeartRate: e.target.value })
          }
        />

        <br /><br />

        {/* Notes */}
        <textarea
          placeholder="Notes"
          value={form.notes}
          onChange={(e) =>
            setForm({ ...form, notes: e.target.value })
          }
        />

        <br /><br />

        <button disabled={loading}>
          {loading ? "Saving..." : "Save Visit"}
        </button>
      </form>
    </div>
  );
}

export default CreateAntenatalVisit;