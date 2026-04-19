import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function CreateDispense() {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [medications, setMedications] = useState([]);

  const [patient, setPatient] = useState("");
  const [items, setItems] = useState([{ medication: "", quantity: "" }]);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const p = await API.get("/patients");
        const m = await API.get("/medicationStock"); 

        setPatients(p.data.data || []);

        const meds = (m.data.data || []).map((x) => ({
          _id: x._id,
          name: x.medication?.name || "Unnamed",
          quantity: x.quantity,
          unitPrice: x.unitPrice,
        }));

        setMedications(meds);

        console.log("MEDICATIONS:", meds);
      } catch (err) {
        console.error(err);
        setMessage("Failed to load data");
      }
    };

    fetchData();
  }, []);

  const addItem = () => {
    setItems([...items, { medication: "", quantity: "" }]);
  };

  const updateItem = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  //  TOTAL CALCULATION 
  const total = items.reduce((sum, i) => {
    const med = medications.find((m) => m._id === i.medication);
    return sum + (med?.unitPrice || 0) * (Number(i.quantity) || 0);
  }, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!patient || items.length === 0) {
      return setMessage("All fields required");
    }

    try {
      setLoading(true);

      //  PAYLOAD (WITH PRICE FIX)
      const payload = {
        patient,
        items: items.map((i) => {
          const med = medications.find((m) => m._id === i.medication);

          return {
            medication: i.medication,
            quantity: Number(i.quantity),
            price: med?.unitPrice || 0,
          };
        }),
      };

      console.log("SENDING:", payload);

      await API.post("/dispenses", payload);

      navigate("/dashboard/dispense");
    } catch (err) {
      console.log("ERROR RESPONSE:", err.response?.data);

      setMessage(
        err.response?.data?.error ||
          err.response?.data?.message ||
          "Error dispensing"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Dispense Medication</h2>

      {message && <p style={{ color: "red" }}>{message}</p>}

      <form onSubmit={handleSubmit}>
        {/* PATIENT */}
        <select value={patient} onChange={(e) => setPatient(e.target.value)}>
          <option value="">Select Patient</option>
          {patients.map((p) => (
            <option key={p._id} value={p._id}>
              {p.firstName} {p.lastName}
            </option>
          ))}
        </select>

        <br /><br />

        <button type="button" onClick={addItem}>
          ➕ Add Medication
        </button>

        {/* ITEMS */}
        {items.map((item, i) => {
          const med = medications.find((m) => m._id === item.medication);

          return (
            <div key={i}>
              <select
                value={item.medication}
                onChange={(e) =>
                  updateItem(i, "medication", e.target.value)
                }
              >
                <option value="">Select Medication</option>
                {medications.map((m) => (
                  <option key={m._id} value={m._id}>
                    {m.name} (Stock: {m.quantity})
                  </option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Quantity"
                value={item.quantity}
                onChange={(e) =>
                  updateItem(i, "quantity", e.target.value)
                }
              />

              {/* SHOW PRICE */}
              {med && (
                <p>
                  Price: ₵{med.unitPrice?.toFixed(2)} | Stock: {med.quantity}
                </p>
              )}
            </div>
          );
        })}

        <br />

        {/* TOTAL DISPLAY */}
        <h3>Total: ₵{total.toFixed(2)}</h3>

        <button disabled={loading}>
          {loading ? "Processing..." : "Dispense"}
        </button>
      </form>
    </div>
  );
}

export default CreateDispense;