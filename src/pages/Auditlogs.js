import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function AuditLogs() {
  const navigate = useNavigate();

  const [logs, setLogs] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchLogs = async () => {
    try {
      setLoading(true);

      const res = await API.get(`/audit?page=${page}&limit=10`);

      setLogs(res.data?.data || []);
      setPages(res.data?.pages || 1);
    } catch (err) {
      console.error(err.response?.data || err.message);

      setError(
        err.response?.status === 403
          ? "Access denied (Admin only)"
          : "Failed to load audit logs"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [page]);

  if (loading) return <p>Loading logs...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Audit Logs</h2>

        {/* CLOSE BUTTON */}
        <button onClick={() => navigate(-1)}>✖ Close</button>
      </div>

      {logs.length === 0 ? (
        <p>No audit logs found</p>
      ) : (
        <>
          <table border="1" width="100%">
            <thead>
              <tr>
                <th>User</th>
                <th>Action</th>
                <th>Entity</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {logs.map((log) => (
                <tr key={log._id}>
                  {/*  FIXED USER DISPLAY */}
                  <td>
                    {log.user
                      ? log.user.name || log.user.email
                      : log.metadata?.system
                      ? "System Process"
                      : "Deleted User"}
                  </td>

                  <td>{log.action}</td>
                  <td>{log.entity}</td>

                  <td>
                    {log.createdAt
                      ? new Date(log.createdAt).toLocaleString()
                      : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* PAGINATION */}
          <div style={{ marginTop: "10px" }}>
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
              ⬅ Prev
            </button>

            <span style={{ margin: "0 10px" }}>
              Page {page} of {pages}
            </span>

            <button disabled={page === pages} onClick={() => setPage(page + 1)}>
              Next ➡
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default AuditLogs;