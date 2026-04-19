import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function CreateLabResult() {
  const navigate = useNavigate();

  const [diagnoses, setDiagnoses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState("");

  const [form, setForm] = useState({
    testName: "",
    result: "",
    normalRange: "",
    amount: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchDiagnoses = async () => {
      try {
        const res = await API.get("/diagnoses");
        setDiagnoses(res.data.data || []);
      } catch {
        setMessage("Failed to load diagnoses");
      }
    };

    fetchDiagnoses();
  }, []);

  const fetchOrders = async (diagnosisId) => {
    try {
      const res = await API.get(`/lab-orders/diagnosis/${diagnosisId}`);
      setOrders(res.data.data || []);
    } catch {
      setOrders([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedOrder) {
      return setMessage("Select a lab order");
    }

    try {
      setLoading(true);

      await API.post("/lab-results", {
        labOrder: selectedOrder,
        testName: form.testName,
        result: form.result,
        normalRange: form.normalRange,
        amount: Number(form.amount),
      });

      setMessage("✅ Lab result created");

      setTimeout(() => {
        navigate("/dashboard/lab-results");
      }, 1000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  const selectedOrderObj = orders.find(o => o._id === selectedOrder);

  return (
    <div style={{ padding: "20px" }}>
      <h3>Create Lab Result</h3>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>

        <select onChange={(e) => fetchOrders(e.target.value)}>
          <option value="">Select Diagnosis</option>
          {diagnoses.map((d) => (
            <option key={d._id} value={d._id}>
              {d.visit?.patient?.firstName} {d.visit?.patient?.lastName} - {d.diagnosis}
            </option>
          ))}
        </select>

        <select
          value={selectedOrder}
          onChange={(e) => {
            setSelectedOrder(e.target.value);

            const order = orders.find(o => o._id === e.target.value);
            if (order) {
              setForm(prev => ({
                ...prev,
                testName: order.tests?.[0] || "",
              }));
            }
          }}
        >
          <option value="">Select Lab Order</option>
          {orders.map((o) => (
            <option key={o._id} value={o._id}>
              {o.tests.join(", ")}
            </option>
          ))}
        </select>

        {selectedOrderObj && (
          <p>
            Patient:{" "}
            {selectedOrderObj.diagnosis?.visit?.patient?.firstName}{" "}
            {selectedOrderObj.diagnosis?.visit?.patient?.lastName}
          </p>
        )}

        <input
          placeholder="Test Name"
          value={form.testName}
          onChange={(e) =>
            setForm({ ...form, testName: e.target.value })
          }
        />

        <input
          placeholder="Result"
          onChange={(e) =>
            setForm({ ...form, result: e.target.value })
          }
        />

        <input
          placeholder="Normal Range"
          onChange={(e) =>
            setForm({ ...form, normalRange: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Amount"
          onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
          }
        />

        <br /><br />

        <button disabled={loading}>
          {loading ? "Processing..." : "Submit"}
        </button>
      </form>
    </div>
  );
}

export default CreateLabResult;