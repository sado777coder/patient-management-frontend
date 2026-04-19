import { useEffect, useState } from "react";
import API from "../api/axios";

function Payment() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [selectedPatient, setSelectedPatient] = useState("");

  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [balance, setBalance] = useState(0);
  const [history, setHistory] = useState([]);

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

  // DEBOUNCE SEARCH
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300); // 300ms delay

    return () => clearTimeout(timer);
  }, [search]);

  // FILTERED PATIENTS
  const filteredPatients = patients.filter((p) =>
    `${p.firstName} ${p.lastName} ${p.registrationNumber}`
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase())
  );

  //  LOAD BALANCE + HISTORY WHEN PATIENT CHANGES
  useEffect(() => {
    const fetchBilling = async () => {
      if (!selectedPatient) return;

      try {
        const res = await API.get(
          `/billing/history/${selectedPatient}?limit=5`
        );

        setBalance(res.data.balance || 0);
        setHistory(res.data.data || []);
      } catch {
        setBalance(0);
        setHistory([]);
      }
    };

    fetchBilling();
  }, [selectedPatient]);

  const handlePay = async () => {
  if (!selectedPatient) {
    return setMessage("Select patient");
  }

  if (!amount || Number(amount) <= 0) {
    return setMessage("Enter valid amount");
  }

  if (Number(amount) < 1) {
    return setMessage("Minimum payment is ₵1");
  }

  try {
    setLoading(true);
    setMessage("");

    const res = await API.post("/payments/checkout", {
      patient: selectedPatient,
      amount: Number(amount),
    });

    window.location.href = res.data.url;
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
      <h2>Make Payment</h2>

      {message && <p style={{ color: "red" }}>{message}</p>}

      {/* SEARCH */}
      <input
        placeholder="Search by name or registration number"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "300px", padding: "8px" }}
      />

      <br /><br />

      {/* SELECT PATIENT */}
      <select
        value={selectedPatient}
        onChange={(e) => setSelectedPatient(e.target.value)}
        style={{ width: "300px", padding: "8px" }}
      >
        <option value="">Select Patient</option>
        {filteredPatients.map((p) => (
          <option key={p._id} value={p._id}>
            {p.firstName} {p.lastName} ({p.registrationNumber})
          </option>
        ))}
      </select>

      {/* SHOW SELECTED */}
      {selectedPatientObj && (
        <p>
          Patient: {selectedPatientObj.firstName}{" "}
          {selectedPatientObj.lastName}
        </p>
      )}

      {/* BALANCE */}
      {selectedPatient && (
        <h4>Outstanding Balance: ₵{Number(balance).toFixed(2)}</h4>
      )}

      {/* HISTORY PREVIEW */}
      {history.length > 0 && (
        <div style={{ marginTop: "10px" }}>
          <h4>Recent Transactions</h4>
          <table border="1" cellPadding="6" style={{ width: "100%" }}>
            <thead>
              <tr>
                <th>Type</th>
                <th>Description</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h) => (
                <tr key={h._id}>
                  <td>{h.type}</td>
                  <td>{h.description}</td>
                  <td>₵{Number(h.amount).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <br />

      {/* AMOUNT */}
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ width: "300px", padding: "8px" }}
      />

      <br /><br />

      <button onClick={handlePay} disabled={loading}>
        {loading ? "Processing..." : "Pay with Card"}
      </button>
    </div>
  );
}

export default Payment;