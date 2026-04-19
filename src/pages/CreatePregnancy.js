import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function CreatePregnancy() {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    patient: "",
    gravida: "",
    para: "",
    lastMenstrualPeriod: "",
    expectedDeliveryDate: "",
    riskLevel: "low",
    notes: ""
  });

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await API.get(
          search
            ? `/patients/search?q=${search}`
            : "/patients?page=1&limit=10"
        );

        setPatients(res.data.data || []);
      } catch (err) {
        console.error(err.response?.data || err.message);
      }
    };

    fetchPatients();
  }, [search]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        ...formData,
        gravida: Number(formData.gravida),
        para: Number(formData.para),
      };

      await API.post("/maternity/pregnancies", payload);

      setMessage("✅ Pregnancy created");
      setTimeout(() => navigate("/dashboard/maternity/pregnancies"), 1000);

    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Create Pregnancy</h3>
      {message && <p>{message}</p>}

      {/* 🔍 SEARCH */}
      <input
        placeholder="Search patient (name or registration number)"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <form onSubmit={handleSubmit}>
        <select
          value={formData.patient}
          onChange={(e) =>
            setFormData({ ...formData, patient: e.target.value })
          }
          required
        >
          <option value="">Select Patient</option>
          {patients.map((p) => (
            <option key={p._id} value={p._id}>
              {p.firstName} {p.lastName} ({p.registrationNumber || ""})
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Gravida"
          value={formData.gravida}
          onChange={(e) =>
            setFormData({ ...formData, gravida: e.target.value })
          }
          required
        />

        <input
          type="number"
          placeholder="Para"
          value={formData.para}
          onChange={(e) =>
            setFormData({ ...formData, para: e.target.value })
          }
          required
        />

        <input
          type="date"
          value={formData.lastMenstrualPeriod}
          onChange={(e) =>
            setFormData({ ...formData, lastMenstrualPeriod: e.target.value })
          }
        />

        <input
          type="date"
          value={formData.expectedDeliveryDate}
          onChange={(e) =>
            setFormData({ ...formData, expectedDeliveryDate: e.target.value })
          }
        />

        <select
          value={formData.riskLevel}
          onChange={(e) =>
            setFormData({ ...formData, riskLevel: e.target.value })
          }
        >
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>

        <textarea
          placeholder="Notes"
          value={formData.notes}
          onChange={(e) =>
            setFormData({ ...formData, notes: e.target.value })
          }
        />

        <button disabled={loading}>
          {loading ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
}

export default CreatePregnancy;