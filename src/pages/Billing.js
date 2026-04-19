import { useEffect, useState } from "react";
import API from "../api/axios";

function Billing() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState("");

  const [history, setHistory] = useState([]);
  const [balance, setBalance] = useState(0);

  const [selected, setSelected] = useState(null);
  const [payData, setPayData] = useState(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // LOAD PATIENTS
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await API.get("/patients");
        setPatients(res.data.data || []);
      } catch {
        setMessage("Failed to load patients");
      }
    };

    fetchPatients();
  }, []);

  const fetchHistory = async () => {
    if (!selectedPatient) {
      return setMessage("Select patient");
    }

    try {
      setLoading(true);
      setMessage("");

      const res = await API.get(`/billing/history/${selectedPatient}`);

      setHistory(res.data.data || []);
      setBalance(res.data.balance || 0);
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to load billing");
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    if (!payData.amount || Number(payData.amount) <= 0) {
      return setMessage("Enter valid amount");
    }

    try {
      setLoading(true);
      setMessage("");

      await API.post("/billing/pay", {
        patient: selectedPatient,
        amount: Number(payData.amount),
      });

      setMessage("✅ Payment successful");

      setPayData(null);
      fetchHistory();
    } catch (err) {
      setMessage(err.response?.data?.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  const selectedPatientObj = patients.find(
    (p) => p._id === selectedPatient
  );

  return (
    <div style={{ padding: "20px" }}>
      <h3>Billing</h3>

      {message && <p style={{ color: "red" }}>{message}</p>}

      {/* SELECT PATIENT */}
      <select
        value={selectedPatient}
        onChange={(e) => setSelectedPatient(e.target.value)}
      >
        <option value="">Select Patient</option>
        {patients.map((p) => (
          <option key={p._id} value={p._id}>
            {p.firstName} {p.lastName} ({p.registrationNumber})
          </option>
        ))}
      </select>

      <button onClick={fetchHistory} disabled={loading}>
        {loading ? "Loading..." : "Load"}
      </button>

      {/* SHOW NAME */}
      {selectedPatientObj && (
        <p>
          Patient: {selectedPatientObj.firstName}{" "}
          {selectedPatientObj.lastName}
        </p>
      )}

      <h4>Balance: ₵{balance.toFixed(2)}</h4>

      
      <button
        onClick={() => {
          if (!selectedPatient) {
            setMessage("Select patient first");
            return;
          }
          setPayData({ amount: "" });
        }}
      >
        ➕ Make Payment
      </button>

      {/* TABLE */}
      <table
        border="1"
        cellPadding="8"
        style={{ width: "100%", marginTop: "10px" }}
      >
        <thead>
          <tr>
            <th>Type</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {history.map((h) => (
            <tr key={h._id}>
              <td>{h.type}</td>
              <td>{h.description}</td>
              <td>₵{Number(h.amount).toFixed(2)}</td>

              <td>
                <button onClick={() => setSelected(h)}>👁</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* VIEW MODAL */}
      {selected && (
        <div
          style={{
            background: "#0008",
            position: "fixed",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: 20,
              borderRadius: "8px",
              minWidth: "300px",
            }}
          >
            <h3>Transaction Details</h3>
            <p>Type: {selected.type}</p>
            <p>Amount: ₵{Number(selected.amount).toFixed(2)}</p>
            <p>{selected.description}</p>

            <button onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}

      {/* PAYMENT MODAL */}
      {payData && (
        <div
          style={{
            background: "#0008",
            position: "fixed",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: 20,
              borderRadius: "8px",
              minWidth: "300px",
            }}
          >
            <h3>Make Payment</h3>

            <input
              type="number"
              placeholder="Amount"
              value={payData.amount}
              onChange={(e) =>
                setPayData({
                  ...payData,
                  amount: e.target.value,
                })
              }
              style={{ width: "100%", padding: "8px" }}
            />

            <br />
            <br />

            <button onClick={handlePayment} disabled={loading}>
              {loading ? "Processing..." : "Pay"}
            </button>

            <button
              onClick={() => setPayData(null)}
              style={{ marginLeft: "10px" }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Billing;