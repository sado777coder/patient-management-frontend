import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function CreatePatient() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    dateOfBirth: "",
    phone: "",
    email: "",
    address: "",
    nationality: "",
    maritalStatus: "",
    occupation: "other",
    bloodGroup: "",
    allergies: "",
    chronicConditions: "",

    emergencyContact: {
      name: "",
      phone: "",
      relation: ""
    },

    insurance: {
      provider: "",
      policyNumber: "",
      expiryDate: "",
      isActive: false
    },

    unit: ""
  });

  const [message, setMessage] = useState("");

  // HANDLE NORMAL FIELDS
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // HANDLE NESTED FIELDS
  const handleNestedChange = (e, section) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [section]: {
        ...formData[section],
        [name]: value
      }
    });
  };

  // HANDLE CHECKBOX
  const handleCheckbox = (e) => {
    setFormData({
      ...formData,
      insurance: {
        ...formData.insurance,
        isActive: e.target.checked
      }
    });
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...formData,

        // CLEAN EMPTY VALUES (IMPORTANT FOR MONGOOSE)
        email: formData.email || undefined,
        bloodGroup: formData.bloodGroup || undefined,
        nationality: formData.nationality || undefined,
        maritalStatus: formData.maritalStatus || undefined,
        occupation: formData.occupation || "other",
        unit: formData.unit || undefined,

        // ARRAYS
        allergies: formData.allergies
          ? formData.allergies.split(",").map(a => a.trim())
          : undefined,

        chronicConditions: formData.chronicConditions
          ? formData.chronicConditions.split(",").map(c => c.trim())
          : undefined,

        // NESTED CLEANUP
        emergencyContact: {
          name: formData.emergencyContact.name || undefined,
          phone: formData.emergencyContact.phone || undefined,
          relation: formData.emergencyContact.relation || undefined
        },

        insurance: {
          provider: formData.insurance.provider || undefined,
          policyNumber: formData.insurance.policyNumber || undefined,
          expiryDate: formData.insurance.expiryDate || undefined,
          isActive: formData.insurance.isActive
        }
      };

      await API.post("/patients", payload);

      setMessage("✅ Patient created successfully");

      // RESET FORM
      setFormData({
        firstName: "",
        lastName: "",
        gender: "",
        dateOfBirth: "",
        phone: "",
        email: "",
        address: "",
        nationality: "",
        maritalStatus: "",
        occupation: "other",
        bloodGroup: "",
        allergies: "",
        chronicConditions: "",

        emergencyContact: {
          name: "",
          phone: "",
          relation: ""
        },

        insurance: {
          provider: "",
          policyNumber: "",
          expiryDate: "",
          isActive: false
        },

        unit: ""
      });

      setTimeout(() => {
        navigate("/dashboard/patients");
      }, 1000);

    } catch (err) {
      console.log(err.response?.data);

      if (err.response?.data?.fields) {
        setMessage(`Duplicate: ${err.response.data.fields.join(", ")}`);
      } else {
        setMessage(err.response?.data?.message || "❌ Failed to create patient");
      }
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create Patient</h2>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>

        <input name="firstName" placeholder="First Name *" onChange={handleChange} required />
        <input name="lastName" placeholder="Last Name *" onChange={handleChange} required />

        <select name="gender" onChange={handleChange} required>
          <option value="">Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <input type="date" name="dateOfBirth" onChange={handleChange} />

        <input name="phone" placeholder="Phone" onChange={handleChange} />

        <input name="email" placeholder="Email" onChange={handleChange} />

        <input name="address" placeholder="Address" onChange={handleChange} />

        <input name="nationality" placeholder="Nationality" onChange={handleChange} />

        <select name="maritalStatus" onChange={handleChange}>
          <option value="">Marital Status</option>
          <option value="single">Single</option>
          <option value="married">Married</option>
          <option value="divorced">Divorced</option>
          <option value="widow">Widow</option>
          <option value="widower">Widower</option>
          <option value="cohabiting">Cohabiting</option>
        </select>

        <select name="occupation" value={formData.occupation} onChange={handleChange}>
  <option value="other">Select Occupation</option>
  <option value="farmer">Farmer</option>
  <option value="tailor">Tailor</option>
  <option value="seamstress">Seamstress</option>
  <option value="student">Student</option>
  <option value="teacher">Teacher</option>
  <option value="fisher">Fisher</option>
  <option value="health_provider">Health Provider</option>
  <option value="trader">Trader</option>
  <option value="driver">Driver</option>
  <option value="civil_servant">Civil Servant</option>
  <option value="unemployed">Unemployed</option>
</select>

        <input name="bloodGroup" placeholder="Blood Group" onChange={handleChange} />

        <input name="allergies" placeholder="Allergies (comma separated)" onChange={handleChange} />
        <input name="chronicConditions" placeholder="Chronic Conditions (comma separated)" onChange={handleChange} />

        <h4>Emergency Contact</h4>
        <input name="name" placeholder="Name" onChange={(e) => handleNestedChange(e, "emergencyContact")} />
        <input name="phone" placeholder="Phone" onChange={(e) => handleNestedChange(e, "emergencyContact")} />
        <input name="relation" placeholder="Relation" onChange={(e) => handleNestedChange(e, "emergencyContact")} />

        <h4>Insurance</h4>
        <input name="provider" placeholder="Provider" onChange={(e) => handleNestedChange(e, "insurance")} />
        <input name="policyNumber" placeholder="Policy Number" onChange={(e) => handleNestedChange(e, "insurance")} />
        <input type="date" name="expiryDate" onChange={(e) => handleNestedChange(e, "insurance")} />

        <label>
          Active:
          <input type="checkbox" checked={formData.insurance.isActive} onChange={handleCheckbox} />
        </label>

        <input name="unit" placeholder="Unit ID" onChange={handleChange} />

        <button type="submit">Create Patient</button>
      </form>
    </div>
  );
}

export default CreatePatient;