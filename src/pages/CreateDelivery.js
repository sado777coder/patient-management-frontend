import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function CreateDelivery() {
  const navigate = useNavigate();

  const [pregnancies, setPregnancies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    pregnancy: "",
    deliveryDate: "",
    type: "",
    babyWeight: "",
    babyGender: "",
    complications: "",
  });

  /* =========================
     FETCH PREGNANCIES
  ========================= */
  useEffect(() => {
    const fetchPregnancies = async () => {
      try {
        const res = await API.get("/maternity/pregnancies");
        setPregnancies(res.data.data || []);
      } catch (err) {
        console.error(err.response?.data || err.message);
      }
    };

    fetchPregnancies();
  }, []);

  /* =========================
     SUBMIT
  ========================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        pregnancy: formData.pregnancy,
        deliveryDate: formData.deliveryDate,
        type: formData.type,
        babyGender: formData.babyGender || undefined,
        complications: formData.complications || undefined,
        babyWeight: formData.babyWeight
          ? Number(formData.babyWeight)
          : undefined,
      };

      await API.post("/maternity/deliveries", payload);

      setMessage("✅ Delivery recorded successfully");

      setTimeout(() => {
        navigate("/dashboard/maternity/deliveries");
      }, 1000);

    } catch (err) {
      console.error(err.response?.data || err.message);
      setMessage(err.response?.data?.message || "❌ Failed to save");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Create Delivery</h3>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>

        {/* Pregnancy */}
        <select
          value={formData.pregnancy}
          onChange={(e) =>
            setFormData({ ...formData, pregnancy: e.target.value })
          }
          required
        >
          <option value="">Select Pregnancy</option>
          {pregnancies.map((p) => (
            <option key={p._id} value={p._id}>
              {p.patient?.firstName} {p.patient?.lastName}
            </option>
          ))}
        </select>

        <br /><br />

        {/* Date */}
        <input
          type="date"
          value={formData.deliveryDate}
          onChange={(e) =>
            setFormData({ ...formData, deliveryDate: e.target.value })
          }
          required
        />

        <br /><br />

        {/* Type */}
        <select
          value={formData.type}
          onChange={(e) =>
            setFormData({ ...formData, type: e.target.value })
          }
          required
        >
          <option value="">Select Delivery Type</option>
          <option value="normal">Normal</option>
          <option value="cesarean">Cesarean Section</option>
        </select>

        <br /><br />

        {/* Baby Gender */}
        <select
          value={formData.babyGender}
          onChange={(e) =>
            setFormData({ ...formData, babyGender: e.target.value })
          }
        >
          <option value="">Select Baby Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <br /><br />

        {/* Baby Weight */}
        <input
          type="number"
          placeholder="Baby Weight (kg)"
          value={formData.babyWeight}
          onChange={(e) =>
            setFormData({ ...formData, babyWeight: e.target.value })
          }
        />

        <br /><br />

        {/* Complications */}
        <input
          placeholder="Complications"
          value={formData.complications}
          onChange={(e) =>
            setFormData({ ...formData, complications: e.target.value })
          }
        />

        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Delivery"}
        </button>

      </form>
    </div>
  );
}

export default CreateDelivery;