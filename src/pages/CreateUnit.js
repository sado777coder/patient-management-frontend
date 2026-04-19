import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function CreateUnit() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    code: "",
    description: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.code) {
      return alert("Name and Code are required");
    }

    try {
      const res = await API.post("/units", form);
      console.log("CREATED:", res.data);

      navigate("/dashboard/units");
    } catch (err) {
      console.error("FULL ERROR:", err);

      alert(
        err?.response?.data?.message ||
        err.message ||
        "Failed to create unit"
      );
    }
  };

  return (
    <div>
      <h2>Create Unit</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name} 
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Code (e.g OPD)"
          value={form.code} 
          onChange={(e) =>
            setForm({ ...form, code: e.target.value })
          }
        />

        <input
          placeholder="Description"
          value={form.description} 
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <button type="submit">Create</button>
      </form>
    </div>
  );
}

export default CreateUnit;