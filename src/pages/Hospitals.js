import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Hospitals() {
  const navigate = useNavigate();

  const [hospitals, setHospitals] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchHospitals = async () => {
    try {
      setLoading(true);

      const res = await API.get(
        `/admin/hospitals?page=${page}&limit=10`
      );

      setHospitals(res.data.data || []);

      setTotalPages(
        res.data.meta?.pages ||
        res.data.pages ||
        1
      );
    } catch (err) {
      console.error(err.response?.data || err.message);

      setMessage(
        err.response?.data?.message ||
          "Failed to load hospitals."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHospitals();
  }, [page]);

  const deactivateHospital = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to deactivate this hospital?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/admin/hospitals/${id}`);

      setMessage("Hospital deactivated successfully.");

      fetchHospitals();
    } catch (err) {
      console.error(err.response?.data || err.message);

      setMessage(
        err.response?.data?.message ||
          "Failed to deactivate hospital."
      );
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h2>Hospitals</h2>
          <p>Manage hospitals registered on the platform.</p>
        </div>

        <button
          onClick={() =>
            navigate("/dashboard/hospitals/create")
          }
          style={styles.addButton}
        >
          + Add Hospital
        </button>
      </div>

      {message && (
        <div style={styles.message}>
          {message}
        </div>
      )}

      {loading ? (
        <p>Loading hospitals...</p>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Code</th>
                <th style={styles.th}>Phone</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {hospitals.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    style={styles.empty}
                  >
                    No hospitals found.
                  </td>
                </tr>
              ) : (
                hospitals.map((hospital) => (
                  <tr key={hospital._id}>
                    <td style={styles.td}>
                      {hospital.name}
                    </td>

                    <td style={styles.td}>
                      {hospital.code}
                    </td>

                    <td style={styles.td}>
                      {hospital.phone || "N/A"}
                    </td>

                    <td style={styles.td}>
                      {hospital.email || "N/A"}
                    </td>

                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.status,
                          backgroundColor:
                            hospital.isActive === false
                              ? "#f8d7da"
                              : "#d4edda",
                          color:
                            hospital.isActive === false
                              ? "#721c24"
                              : "#155724",
                        }}
                      >
                        {hospital.isActive === false
                          ? "Inactive"
                          : "Active"}
                      </span>
                    </td>

                    <td style={styles.td}>
                      <button
                        onClick={() =>
                          navigate(
                            `/dashboard/hospitals/edit/${hospital._id}`
                          )
                        }
                        style={styles.editButton}
                      >
                        Edit
                      </button>

                      {hospital.isActive !== false && (
                        <button
                          onClick={() =>
                            deactivateHospital(hospital._id)
                          }
                          style={styles.deactivateButton}
                        >
                          Deactivate
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <div style={styles.pagination}>
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  addButton: {
    background: "#007bff",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  message: {
    padding: "12px",
    background: "#eef7ee",
    border: "1px solid #b7ddb7",
    borderRadius: "6px",
    marginBottom: "15px",
  },

  tableWrapper: {
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "#fff",
  },

  th: {
    border: "1px solid #ddd",
    padding: "12px",
    background: "#f5f5f5",
    textAlign: "left",
  },

  td: {
    border: "1px solid #ddd",
    padding: "12px",
  },

  empty: {
    textAlign: "center",
    padding: "30px",
  },

  status: {
    padding: "5px 10px",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "bold",
  },

  editButton: {
    marginRight: "8px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    padding: "7px 10px",
    borderRadius: "4px",
    cursor: "pointer",
  },

  deactivateButton: {
    background: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "7px 10px",
    borderRadius: "4px",
    cursor: "pointer",
  },

  pagination: {
    display: "flex",
    gap: "15px",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "20px",
  },
};

export default Hospitals;