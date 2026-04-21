import { useEffect, useState } from "react";
import API from "../api/axios";

function Dispense() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState(null);

  const [search, setSearch] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const [showCreate, setShowCreate] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const [patients, setPatients] = useState([]);
  const [medications, setMedications] = useState([]);

  const [formData, setFormData] = useState({
    patient: "",
    items: [{ medication: "", quantity: 1 }],
  });

  const [message, setMessage] = useState("");

  // ================= FETCH =================
  const fetchDispense = async (pageNumber = 1) => {
    try {
      setLoading(true);
      setError("");

      const res = await API.get(`/dispenses?page=${pageNumber}&limit=10`);

      setRecords(res.data.data || []);
      setMeta(res.data.meta || null);
      setIsSearching(false);
    } catch (err) {
      console.error(err);
      setError("Failed to load dispense records");
    } finally {
      setLoading(false);
    }
  };

  const searchDispense = async (query) => {
    try {
      setLoading(true);
      setError("");
      setIsSearching(true);

      const res = await API.get(`/dispenses/search?q=${query}`);

      setRecords(res.data.data || []);
      setMeta(null);
    } catch (err) {
      console.error(err);
      setError("Search failed");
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

  const loadMedications = async () => {
    try {
      const res = await API.get("/medicationStock");

      const meds = (res.data.data || []).map((x) => ({
        _id: x._id,
        name: x.medication?.name || "Unnamed",
        quantity: x.quantity,
        unitPrice: x.unitPrice,
      }));

      setMedications(meds);
    } catch (err) {
      console.error(err);
    }
  };

  // ================= EFFECTS =================
  useEffect(() => {
    if (!search.trim()) fetchDispense(page);
  }, [page]);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim()) searchDispense(search);
      else fetchDispense(page);
    }, 500);

    return () => clearTimeout(delay);
  }, [search]);

  // ================= OPEN MODAL =================
  const openCreateModal = async () => {
    await loadPatients();
    await loadMedications();

    setFormData({
      patient: "",
      items: [{ medication: "", quantity: 1 }],
    });

    setMessage(""); // clear old message
    setIsEdit(false);
    setShowCreate(true);
  };

  const openEditModal = async (record) => {
    await loadPatients();
    await loadMedications();

    setFormData({
      _id: record._id,
      patient: record.patient?._id,
      items: record.items.map((i) => ({
        medication: i.medication?._id,
        quantity: i.quantity,
      })),
    });

    setMessage(""); // 🔥 clear old message
    setIsEdit(true);
    setShowCreate(true);
  };

  // ================= FORM =================
  const handleItemChange = (index, field, value) => {
    const updated = [...formData.items];
    updated[index][field] = value;
    setFormData({ ...formData, items: updated });
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { medication: "", quantity: 1 }],
    });
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;

    try {
      await API.delete(`/dispenses/${id}`);
      fetchDispense(page);
    } catch (err) {
      console.error(err);
    }
  };

  // ================= SUBMIT =================
  const handleSubmit = async () => {
    if (!formData.patient) return setMessage("Select patient");

    try {
      setLoading(true);
      setMessage("");

      const payload = {
        patient: formData.patient,
        items: formData.items.map((i) => {
          const med = medications.find((m) => m._id === i.medication);

          return {
            medication: i.medication,
            quantity: Number(i.quantity),
            price: med?.unitPrice || 0,
          };
        }),
      };

      if (isEdit) {
        await API.put(`/dispenses/${formData._id}`, payload);
        setMessage("✅ Updated successfully");
      } else {
        await API.post("/dispenses", payload);
        setMessage("✅ Dispense created successfully");
      }

      // 🔥 AUTO CLEAR MESSAGE
      setTimeout(() => {
        setMessage("");
      }, 2000);

      setFormData({
        patient: "",
        items: [{ medication: "", quantity: 1 }],
      });

      setShowCreate(false);
      fetchDispense(page);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error");

      setTimeout(() => {
        setMessage("");
      }, 2000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Dispense History</h3>

      {message && <p style={{ color: "green" }}>{message}</p>}

      {/* SEARCH */}
      <input
        placeholder="Search (name or registration number)..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br /><br />

      <button onClick={openCreateModal}>➕ Create Dispense</button>

      {/* TABLE */}
      <table border="1" cellPadding="8" style={{ width: "100%", marginTop: "10px" }}>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Medications</th>
            <th>Total</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {records.map((d) => (
            <tr key={d._id}>
              <td>
                {d.patient?.firstName} {d.patient?.lastName}
                <br />
                <small>{d.patient?.registrationNumber}</small>
              </td>

              <td>
                {d.items?.map((i, idx) => (
                  <div key={idx}>
                    💊 {i.medication?.name || "Medication"} — {i.quantity}
                  </div>
                ))}
              </td>

              <td>₵{Number(d.totalAmount || 0).toFixed(2)}</td>

              <td>
                {d.createdAt
                  ? new Date(d.createdAt).toLocaleString()
                  : "-"}
              </td>

              <td>
                <button onClick={() => openEditModal(d)}>✏️</button>
                <button onClick={() => handleDelete(d._id)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* MODAL */}
      {showCreate && (
        <div style={{ background: "#0008", position: "fixed", inset: 0 }}>
          <div style={{ background: "#fff", padding: 20 }}>
            <h3>{isEdit ? "Edit Dispense" : "Create Dispense"}</h3>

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

            {formData.items.map((item, index) => (
              <div key={index}>
                <select
                  value={item.medication}
                  onChange={(e) =>
                    handleItemChange(index, "medication", e.target.value)
                  }
                >
                  <option value="">Select Medication</option>
                  {medications.map((m) => (
                    <option key={m._id} value={m._id}>
                      {m.name}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    handleItemChange(index, "quantity", e.target.value)
                  }
                />
              </div>
            ))}

            <button onClick={addItem}>+ Add Item</button>

            <br /><br />

            <button onClick={handleSubmit}>
              {loading ? "Saving..." : isEdit ? "Update" : "Save"}
            </button>

            <button
              onClick={() => {
                setShowCreate(false);
                setMessage(""); //  clear when closing
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dispense;