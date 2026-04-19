import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

function PatientProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const res = await API.get(`/patients/${id}`);
        setPatient(res.data.data);
      } catch (err) {
        console.error(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPatient();
  }, [id]);

  if (loading) return <p>Loading patient...</p>;
  if (!patient) return <p>Patient not found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <h2>Patient Profile</h2>

      <div style={{ marginTop: "20px" }}>
        <p><b>Name:</b> {patient.firstName} {patient.lastName}</p>
        <p><b>Gender:</b> {patient.gender}</p>
        <p><b>Phone:</b> {patient.phone}</p>
        <p><b>Email:</b> {patient.email}</p>
        <p><b>Patient ID:</b> {patient.registrationNumber}</p>

        <p>
          <b>Created By:</b>{" "}
          {patient.createdBy
            ? `${patient.createdBy.firstName || ""} ${patient.createdBy.lastName || ""}`.trim() ||
              patient.createdBy.email ||
              "Unknown"
            : "N/A"}
        </p>
      </div>
    </div>
  );
}

export default PatientProfile;