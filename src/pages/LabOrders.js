import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function LabOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [selected, setSelected] = useState(null);
  const [editData, setEditData] = useState(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");

  const fetchOrders = useCallback(async () => {
    const res = await API.get(`/lab-orders?page=${page}&limit=10`);
    setOrders(res.data.data || []);
    setTotalPages(res.data.pages || 1);
  }, [page]);

  const searchOrders = useCallback(async () => {
    if (!search.trim()) return fetchOrders();

    const res = await API.get(`/lab-orders/search?q=${search}`);
    setOrders(res.data.data || []);
    setTotalPages(1);
  }, [search, fetchOrders]);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim()) searchOrders();
      else fetchOrders();
    }, 400);

    return () => clearTimeout(delay);
  }, [search, page, searchOrders, fetchOrders]);

  const handleUpdate = async () => {
    await API.patch(`/lab-orders/${editData._id}`, {
      tests: editData.tests,
      notes: editData.notes,
      status: editData.status,
    });

    setEditData(null);
    fetchOrders();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Lab Orders</h3>

      <button onClick={() => navigate("/dashboard/lab-orders/create")}>
        ➕ Add Lab Order
      </button>

      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      <table border="1" cellPadding="8" style={{ width: "100%", marginTop: "10px" }}>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Tests</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td>
                {o.diagnosis?.visit?.patient?.firstName}{" "}
                {o.diagnosis?.visit?.patient?.lastName}
              </td>

              <td>{o.tests.join(", ")}</td>
              <td>{o.status}</td>

              <td>
                <button onClick={() => setSelected(o)}>👁</button>
                <button onClick={() => setEditData(o)}>✏️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
        <span> Page {page} of {totalPages} </span>
        <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
      </div>

      {/* VIEW */}
      {selected && (
        <div style={{ background: "#0008", position: "fixed", inset: 0 }}>
          <div style={{ background: "#fff", padding: 20 }}>
            <h3>Details</h3>
            <p>Tests: {selected.tests.join(", ")}</p>
            <p>Status: {selected.status}</p>
            <p>Notes: {selected.notes}</p>

            <button onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}

      {/* EDIT */}
      {editData && (
        <div style={{ background: "#0008", position: "fixed", inset: 0 }}>
          <div style={{ background: "#fff", padding: 20 }}>
            <h3>Edit Lab Order</h3>

            <input
              value={editData.tests.join(", ")}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  tests: e.target.value.split(",").map(t => t.trim()),
                })
              }
            />

            <input
              value={editData.status}
              onChange={(e) =>
                setEditData({ ...editData, status: e.target.value })
              }
            />

            <textarea
              value={editData.notes || ""}
              onChange={(e) =>
                setEditData({ ...editData, notes: e.target.value })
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

export default LabOrders;