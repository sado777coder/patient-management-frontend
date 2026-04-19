import { useEffect, useState, useCallback } from "react";
import API from "../api/axios";

function Admissions() {
  const [admissions, setAdmissions] = useState([]);
  const [beds, setBeds] = useState([]);
  const [patients, setPatients] = useState([]);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [form, setForm] = useState({
    patient: "",
    bed: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // AUTO CLEAR MESSAGE
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  const getAvailableBed = () => {
    return beds.find((b) => !b.isOccupied);
  };

  const fetchData = useCallback(async () => {
    try {
      const [a, b, p] = await Promise.all([
        API.get(`/admissions?page=${page}&limit=10`),
        API.get("/beds"),
        API.get("/patients"),
      ]);

      const active = (a.data.data || []).filter(
        (x) => x.status !== "discharged"
      );

      setAdmissions(active);
      setTotalPages(a.data.pagination?.totalPages || 1);
      setBeds(b.data.data || []);
      setPatients(p.data.data || []);
    } catch (err) {
      console.error(err);
    }
  }, [page]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const selectedBedId = form.bed || getAvailableBed()?._id;

      if (!selectedBedId) {
        setMessage("❌ No beds available");
        return;
      }

      const selectedBed = beds.find((b) => b._id === selectedBedId);

      await API.post("/admissions", {
        patient: form.patient,
        bed: selectedBedId,
        ward: selectedBed.ward,
      });

      setMessage(`✅ Admitted to ${selectedBed.ward} - Bed ${selectedBed.bedNumber}`);
      setForm({ patient: "", bed: "" });

      fetchData();
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Failed");
    } finally {
      setLoading(false);
    }
  };

  const dischargePatient = async (id) => {
    if (!window.confirm("Discharge this patient?")) return;

    try {
      await API.post("/discharge", { admission: id });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Admissions</h2>

      {/* FORM */}
      <div className="bg-white shadow rounded-xl p-4 mb-6">
        <h3 className="mb-3 font-medium">Admit Patient</h3>

        {message && <p>{message}</p>}

        <form onSubmit={handleSubmit} className="flex gap-3">
          <select
            className="border p-2 flex-1"
            value={form.patient}
            onChange={(e) =>
              setForm({ ...form, patient: e.target.value })
            }
            required
          >
            <option value="">Select Patient</option>
            {patients.map((p) => (
              <option key={p._id} value={p._id}>
                {p.firstName} {p.lastName}
              </option>
            ))}
          </select>

          <select
            className="border p-2 flex-1"
            value={form.bed}
            onChange={(e) =>
              setForm({ ...form, bed: e.target.value })
            }
          >
            <option value="">Auto Assign Bed</option>
            {beds
              .filter((b) => !b.isOccupied)
              .map((b) => (
                <option key={b._id} value={b._id}>
                  {b.ward} - Bed {b.bedNumber}
                </option>
              ))}
          </select>

          <button className="bg-blue-600 text-white px-4 rounded">
            {loading ? "Admitting..." : "Admit"}
          </button>
        </form>
      </div>

      {/* TABLE */}
<div className="p-6">
  <h3 className="mb-3">Current Admissions</h3>

  <table border="1" cellPadding="8" width="100%">
    <thead>
      <tr>
        <th>Patient</th>
        <th>Ward</th>
        <th>Bed</th>
        <th>Status</th>
        <th>Date</th>
        <th>Actions</th>
      </tr>
    </thead>

    <tbody>
      {admissions.map((a) => (
        <tr key={a._id}>
          <td>
            {a.patient?.firstName} {a.patient?.lastName}
          </td>

          <td>{a.bed?.ward}</td>

          <td>{a.bed?.bedNumber}</td>

          <td>{a.status}</td>

          <td>
            {a.createdAt
              ? new Date(a.createdAt).toLocaleString()
              : "-"}
          </td>

          <td>
            <button onClick={() => dischargePatient(a._id)}>
              ❌
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
    </div>
  );
}

export default Admissions;