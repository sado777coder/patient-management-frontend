import { useEffect, useState, useCallback } from "react";
import API from "../api/axios";

function MedicationStock() {
  const [data, setData] = useState([]);
  const [editData, setEditData] = useState(null);

  const [createData, setCreateData] = useState({
    medication: "",
    batchNumber: "",
    quantity: "",
    unitPrice: "",
  });

  const [medications, setMedications] = useState([]);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // ================= FETCH =================
  const fetchData = useCallback(async () => {
    try {
      const res = await API.get(`/medicationStock?page=${page}&limit=10`);
      setData(res.data.data || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      console.error(err);
    }
  }, [page]);

  const fetchMedications = async () => {
    try {
      const res = await API.get("/medications");
      setMedications(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
    fetchMedications();
  }, [fetchData]);

  // ================= ACTIONS =================
  const handleCreate = async () => {
    try {
      await API.post("/medicationStock", createData);

      setCreateData({
        medication: "",
        batchNumber: "",
        quantity: "",
        unitPrice: "",
      });

      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async () => {
    try {
      await API.put(`/medicationStock/${editData._id}`, editData);
      setEditData(null);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete stock?")) return;
    try {
      await API.delete(`/medicationStock/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const getMedicationName = (id) => {
    const med = medications.find((m) => m._id === id);
    return med ? med.name : "Unknown";
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Medication Stock</h3>

      {/* CREATE */}
      <h4>Add Stock</h4>

      <select
        value={createData.medication}
        onChange={(e) =>
          setCreateData({ ...createData, medication: e.target.value })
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
        placeholder="Batch"
        value={createData.batchNumber}
        onChange={(e) =>
          setCreateData({ ...createData, batchNumber: e.target.value })
        }
      />

      <input
        type="number"
        placeholder="Quantity"
        value={createData.quantity}
        onChange={(e) =>
          setCreateData({ ...createData, quantity: e.target.value })
        }
      />

      <input
        type="number"
        placeholder="Price"
        value={createData.unitPrice}
        onChange={(e) =>
          setCreateData({ ...createData, unitPrice: e.target.value })
        }
      />

      <button onClick={handleCreate}>➕ Add</button>

      {/* TABLE */}
      <table border="1" cellPadding="8" style={{ marginTop: 10, width: "100%" }}>
        <thead>
          <tr>
            <th>Medication</th>
            <th>Batch</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((m) => (
            <tr key={m._id}>
              <td>{getMedicationName(m.medication)}</td>
              <td>{m.batchNumber}</td>
              <td>{m.quantity}</td>
              <td>GHS {m.unitPrice}</td>

              <td>
                <button onClick={() => setEditData(m)}>✏️</button>
                <button onClick={() => handleDelete(m._id)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>

        <span> Page {page} of {totalPages} </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>

      {/* EDIT */}
      {editData && (
        <div style={{ background: "#0008", position: "fixed", inset: 0 }}>
          <div style={{ background: "#fff", padding: 20 }}>
            <h3>Edit Stock</h3>

            <input
              value={editData.batchNumber}
              onChange={(e) =>
                setEditData({ ...editData, batchNumber: e.target.value })
              }
            />

            <input
              value={editData.quantity}
              onChange={(e) =>
                setEditData({ ...editData, quantity: e.target.value })
              }
            />

            <input
              value={editData.unitPrice}
              onChange={(e) =>
                setEditData({ ...editData, unitPrice: e.target.value })
              }
            />

            <button onClick={handleUpdate}>Save</button>
            <button onClick={() => setEditData(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MedicationStock;