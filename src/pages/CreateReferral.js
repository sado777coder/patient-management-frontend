import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; 
import API from "../api/axios";

function CreateReferral() {
  const navigate = useNavigate(); 

  const [pregnancies, setPregnancies] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false); 

  const [formData, setFormData] = useState({
    pregnancy: "",
    referralDate: "",
    referredTo: "",
    reason: "",
    notes: ""
  });

  // FETCH PREGNANCIES
  useEffect(() => {
    API.get("/maternity/pregnancies")
      .then(res => setPregnancies(res.data.data || []))
      .catch(err => console.error(err.response?.data || err.message));
  }, []);

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await API.post("/maternityLifeCycle/referrals", formData);

      setMessage("✅ Referral created");

      //  redirect after success
      setTimeout(() => {
        navigate("/dashboard/maternityLifeCycle/referrals");
      }, 1000);

    } catch (err) {
      console.error(err.response?.data || err.message);
      setMessage(err.response?.data?.message || "❌ Error creating referral");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Create Referral</h3>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>

        <select
          value={formData.pregnancy}
          onChange={(e) =>
            setFormData({ ...formData, pregnancy: e.target.value })
          }
          required
        >
          <option value="">Select Pregnancy</option>
          {pregnancies.map(p => (
            <option key={p._id} value={p._id}>
              {p.patient?.firstName} {p.patient?.lastName}
            </option>
          ))}
        </select>

        <br /><br />

        <input
          type="date"
          value={formData.referralDate}
          onChange={(e) =>
            setFormData({ ...formData, referralDate: e.target.value })
          }
          required
        />

        <br /><br />

        <input
          placeholder="Referred To"
          value={formData.referredTo}
          onChange={(e) =>
            setFormData({ ...formData, referredTo: e.target.value })
          }
        />

        <br /><br />

        <input
          placeholder="Reason"
          value={formData.reason}
          onChange={(e) =>
            setFormData({ ...formData, reason: e.target.value })
          }
        />

        <br /><br />

        <textarea
          placeholder="Notes"
          value={formData.notes}
          onChange={(e) =>
            setFormData({ ...formData, notes: e.target.value })
          }
        />

        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Referral"}
        </button>

      </form>
    </div>
  );
}

export default CreateReferral;