import { useEffect, useState, useCallback } from "react";
import API from "../api/axios";

function Medications() {
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null);
  const [editData, setEditData] = useState(null);
  const [createData, setCreateData] = useState({
    name: "",
    form: "",
    strength: "",
    category: "",
  });

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");

  // ================= FETCH =================
  const fetchData = useCallback(async () => {
    try {
      const res = await API.get(
        `/medications?page=${page}&limit=10&search=${search}`
      );
      setData(res.data.data || []);
      setTotalPages(res.data.pagination?.totalPages || 1);
    } catch (err) {
      console.error(err);
    }
  }, [page, search]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ================= ACTIONS =================
  const handleCreate = async () => {
    try {
      await API.post("/medications", createData);
      setCreateData({ name: "", form: "", strength: "", category: "" });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async () => {
    try {
      await API.put(`/medications/${editData._id}`, editData);
      setEditData(null);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete medication?")) return;
    try {
      await API.delete(`/medications/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Medications</h3>

      {/* CREATE */}
      <div>
        <input
          placeholder="Name"
          value={createData.name}
          onChange={(e) =>
            setCreateData({ ...createData, name: e.target.value })
          }
        />
        <input
          placeholder="Form"
          value={createData.form}
          onChange={(e) =>
            setCreateData({ ...createData, form: e.target.value })
          }
        />
        <input
          placeholder="Strength"
          value={createData.strength}
          onChange={(e) =>
            setCreateData({ ...createData, strength: e.target.value })
          }
        />
        <input
          placeholder="Category"
          value={createData.category}
          onChange={(e) =>
            setCreateData({ ...createData, category: e.target.value })
          }
        />

        <button onClick={handleCreate}>➕ Add</button>
      </div>

      <br />

      {/* SEARCH */}
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      {/* TABLE */}
      <table border="1" cellPadding="8" style={{ marginTop: 10, width: "100%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Form</th>
            <th>Strength</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((m) => (
            <tr key={m._id}>
              <td>{m.name}</td>
              <td>{m.form}</td>
              <td>{m.strength}</td>

              <td>
                <button onClick={() => setSelected(m)}>👁</button>
                <button onClick={() => setEditData(m)}>✏️</button>
                <button onClick={() => handleDelete(m._id)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div style={{ marginTop: 10 }}>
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

      {/* VIEW */}
      {selected && (
        <div style={{ background: "#0008", position: "fixed", inset: 0 }}>
          <div style={{ background: "#fff", padding: 20 }}>
            <h3>{selected.name}</h3>
            <p>Form: {selected.form}</p>
            <p>Strength: {selected.strength}</p>
            <p>Category: {selected.category}</p>
            <button onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}

      {/* EDIT */}
      {editData && (
        <div style={{ background: "#0008", position: "fixed", inset: 0 }}>
          <div style={{ background: "#fff", padding: 20 }}>
            <h3>Edit Medication</h3>

            <input
              value={editData.name}
              onChange={(e) =>
                setEditData({ ...editData, name: e.target.value })
              }
            />
            <input
              value={editData.form}
              onChange={(e) =>
                setEditData({ ...editData, form: e.target.value })
              }
            />
            <input
              value={editData.strength}
              onChange={(e) =>
                setEditData({ ...editData, strength: e.target.value })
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

export default Medications;