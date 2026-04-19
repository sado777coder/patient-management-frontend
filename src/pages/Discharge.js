import { useEffect, useState } from "react";
import API from "../api/axios";

function Discharge() {
  const [admissions, setAdmissions] = useState([]);
  const [discharges, setDischarges] = useState([]);

  const [form, setForm] = useState({
    admission: "",
    summary: "",
  });

  const [billStatus, setBillStatus] = useState(null);
  const [message, setMessage] = useState("");

  const fetchData = async () => {
    try {
      const [a, d] = await Promise.all([
        API.get("/admissions"),
        API.get("/discharges"), 
      ]);

      setAdmissions(
        (a.data.data || []).filter((x) => x.status !== "discharged")
      );

      setDischarges(d.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const checkBills = async (admissionId) => {
    try {
      setBillStatus(null);

      if (!admissionId) return;

      const res = await API.get(`/billing/check/${admissionId}`);
      setBillStatus(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (billStatus?.unpaid > 0) {
      return setMessage("❌ Cannot discharge — unpaid bills exist");
    }

    try {
      await API.post("/discharges", form); 

      setMessage("✅ Discharged successfully");

      setForm({ admission: "", summary: "" });
      setBillStatus(null);

      fetchData();
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Failed");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Discharge Patient</h2>

      <div className="bg-white shadow p-4 rounded-xl mb-6">
        {message && <p className="mb-2">{message}</p>}

        <form onSubmit={handleSubmit}>
          <select
            className="border p-2 w-full mb-3"
            value={form.admission}
            onChange={(e) => {
              setForm({ ...form, admission: e.target.value });
              checkBills(e.target.value);
            }}
            required
          >
            <option value="">Select Patient</option>
            {admissions.map((a) => (
              <option key={a._id} value={a._id}>
                {a.patient?.firstName} {a.patient?.lastName} - Bed{" "}
                {a.bed?.bedNumber || "N/A"}
              </option>
            ))}
          </select>

          {billStatus?.unpaid > 0 && (
            <p className="text-red-600 mb-2">
              ⚠️ {billStatus.unpaid} unpaid bills — cannot discharge
            </p>
          )}

          <textarea
            className="border p-2 w-full mb-3"
            placeholder="Discharge summary..."
            value={form.summary}
            onChange={(e) =>
              setForm({ ...form, summary: e.target.value })
            }
            required
          />

          <button className="bg-green-600 text-white px-4 py-2 rounded">
            Discharge
          </button>
        </form>
      </div>

      <div className="bg-white shadow p-4 rounded-xl">
        <h3 className="mb-3">Discharged Patients</h3>

        {discharges.map((d) => (
          <div key={d._id} className="border-b py-2 text-sm">
            <b>
              {d.admission?.patient?.firstName}{" "}
              {d.admission?.patient?.lastName}
            </b>{" "}
            — Bed {d.admission?.bed?.bedNumber || "N/A"}
            <p className="text-gray-600">{d.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Discharge;