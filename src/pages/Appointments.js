import { useEffect, useState } from "react";
import API from "../api/axios";

function Appointments() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState(null);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [formData, setFormData] = useState({
    patient: "",
    doctor: "",
    date: "",
    reason: "",
    status: "scheduled",
  });

  const [message, setMessage] = useState("");

  // ================= FETCH =================
  const fetchAppointments = async (pageNumber = 1) => {
    try {
      setLoading(true);

      const res = await API.get("/appointments", {
        params: {
          page: pageNumber,
          limit: 10,
          status: status || undefined,
        },
      });

      setRecords(res.data.data || []);
      setMeta(res.data.meta || null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const searchAppointments = async (query) => {
    try {
      setLoading(true);

      const res = await API.get("/appointments/search", {
        params: { q: query },
      });

      setRecords(res.data.data || []);
      setMeta(null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ================= LOAD =================
  const loadPatients = async () => {
    try {
      const res = await API.get("/patients");
      setPatients(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const loadDoctors = async () => {
    try {
      const res = await API.get("/users?role=doctor");
      setDoctors(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  // ================= EFFECTS =================
  useEffect(() => {
    if (!search.trim()) fetchAppointments(page);
  }, [page, status]);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim()) searchAppointments(search);
      else fetchAppointments(page);
    }, 400);

    return () => clearTimeout(delay);
  }, [search]);

  // ================= MODAL =================
  const openCreateModal = async () => {
    await loadPatients();
    await loadDoctors();

    setFormData({
      patient: "",
      doctor: "",
      date: "",
      reason: "",
      status: "scheduled",
    });

    setIsEdit(false);
    setShowModal(true);
  };

  const openEditModal = async (record) => {
    await loadPatients();
    await loadDoctors();

    setFormData({
      _id: record._id,
      patient: record.patient?._id,
      doctor: record.doctor?._id,
      date: record.date?.slice(0, 16), // for datetime-local
      reason: record.reason,
      status: record.status,
    });

    setIsEdit(true);
    setShowModal(true);
  };

  // ================= DELETE (CANCEL) =================
  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this appointment?")) return;

    try {
      await API.put(`/appointments/${id}`, { status: "cancelled" });
      fetchAppointments(page);
    } catch (err) {
      console.error(err);
    }
  };

  // ================= SUBMIT =================
  const handleSubmit = async () => {
    if (!formData.patient || !formData.doctor || !formData.date) {
      return setMessage("All fields required");
    }

    try {
      setLoading(true);
      setMessage("");

      if (isEdit) {
        await API.put(`/appointments/${formData._id}`, formData);
        setMessage("✅ Updated successfully");
      } else {
        await API.post("/appointments", formData);
        setMessage("✅ Appointment created");
      }

      setShowModal(false);
      fetchAppointments(page);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  // ================= STATUS COLOR =================
  const getStatusColor = (status) => {
    if (status === "completed") return "green";
    if (status === "cancelled") return "red";
    return "orange";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Appointments</h3>

      {message && <p style={{ color: "green" }}>{message}</p>}

      {/* SEARCH + FILTER */}
      <input
        placeholder="Search (patient, doctor, reason...)"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setStatus(e.target.value)}>
        <option value="">All Status</option>
        <option value="scheduled">Scheduled</option>
        <option value="completed">Completed</option>
        <option value="cancelled">Cancelled</option>
      </select>

      <br /><br />

      <button onClick={openCreateModal}>➕ New Appointment</button>

      {/* TABLE */}
      <table border="1" cellPadding="8" style={{ width: "100%", marginTop: "10px" }}>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {records.map((a) => (
            <tr key={a._id}>
              <td>
                {a.patient?.firstName} {a.patient?.lastName}
                <br />
                <small>{a.patient?.registrationNumber}</small>
              </td>

              <td>{a.doctor?.name}</td>

              <td>{new Date(a.date).toLocaleString()}</td>

              <td>
                <span
                  style={{
                    padding: "4px 8px",
                    borderRadius: "6px",
                    color: "white",
                    background: getStatusColor(a.status),
                  }}
                >
                  {a.status}
                </span>
              </td>

              <td>
                <button onClick={() => openEditModal(a)}>✏️</button>

                {a.status !== "cancelled" && (
                  <button onClick={() => handleCancel(a._id)}>❌</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINATION */}
      {!search && (
        <div style={{ marginTop: "20px" }}>
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Prev
          </button>

          <span>
            {" "}
            Page {meta?.page || 1} of {meta?.pages || 1}{" "}
          </span>

          <button
            disabled={page >= (meta?.pages || 1)}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}

      {/* MODAL */}
      {showModal && (
        <div style={{ background: "#0008", position: "fixed", inset: 0 }}>
          <div style={{ background: "#fff", padding: 20 }}>
            <h3>{isEdit ? "Edit Appointment" : "Create Appointment"}</h3>

            {/* PATIENT */}
            <select
              value={formData.patient}
              onChange={(e) =>
                setFormData({ ...formData, patient: e.target.value })
              }
            >
              <option value="">Select Patient</option>
              {patients.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.firstName} {p.lastName}
                </option>
              ))}
            </select>

            {/* DOCTOR */}
            <select
              value={formData.doctor}
              onChange={(e) =>
                setFormData({ ...formData, doctor: e.target.value })
              }
            >
              <option value="">Select Doctor</option>
              {doctors.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.name}
                </option>
              ))}
            </select>

            <input
              type="datetime-local"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
            />

            <input
              placeholder="Reason"
              value={formData.reason}
              onChange={(e) =>
                setFormData({ ...formData, reason: e.target.value })
              }
            />

            {isEdit && (
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            )}

            <br /><br />

            <button onClick={handleSubmit}>
              {loading ? "Saving..." : isEdit ? "Update" : "Save"}
            </button>

            <button onClick={() => setShowModal(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Appointments;