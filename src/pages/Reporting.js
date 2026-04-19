import { useState, useEffect } from "react";
import API from "../api/axios";

function Reporting() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [unit, setUnit] = useState("");
  const [q, setQ] = useState("");
  const [units, setUnits] = useState([]);

  const [previewData, setPreviewData] = useState([]);
  const [previewTitle, setPreviewTitle] = useState("");
  const [previewEndpoint, setPreviewEndpoint] = useState("");
  const [previewFile, setPreviewFile] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const res = await API.get("/units");

        if (Array.isArray(res.data)) setUnits(res.data);
        else if (Array.isArray(res.data.data)) setUnits(res.data.data);
        else if (Array.isArray(res.data.units)) setUnits(res.data.units);
        else setUnits([]);
      } catch (err) {
        console.error(err.message);
        setUnits([]);
      }
    };

    fetchUnits();
  }, []);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (from) params.append("from", from);
    if (to) params.append("to", to);
    if (unit) params.append("unit", unit);
    if (q) params.append("q", q);

    return params.toString() ? `?${params.toString()}` : "";
  };

  // ---------------- DOWNLOAD CSV ----------------
  const downloadCSV = async (endpoint, filename) => {
    try {
      const res = await API.get(`${endpoint}${buildQuery()}`, {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  // ---------------- PREVIEW (FIXED SAFE) ----------------
  const previewReport = async (endpoint, name, file) => {
    try {
      // IMPORTANT: MUST HIT /preview endpoint (JSON)
      const res = await API.get(
        endpoint.replace("/csv", "/preview") + buildQuery()
      );

      const data = res.data;

      let parsed = [];

      try {
        parsed = typeof data === "string" ? JSON.parse(data) : data;
      } catch (e) {
        parsed = [];
      }

      setPreviewData(Array.isArray(parsed) ? parsed.slice(0, 50) : []);
      setPreviewTitle(name);
      setPreviewEndpoint(endpoint);
      setPreviewFile(file);
      setShowPreview(true);
    } catch (err) {
      console.error(err.response?.data || err.message);
      setPreviewData([]);
    }
  };

  const reports = [
    { name: "Patients", path: "/reporting/patients/csv", file: "patients.csv" },
    { name: "Diagnoses", path: "/reporting/diagnoses/csv", file: "diagnoses.csv" },
    { name: "Dispense", path: "/reporting/dispense/csv", file: "dispense.csv" },
    { name: "Prescriptions", path: "/reporting/prescriptions/csv", file: "prescriptions.csv" },
    { name: "Labs", path: "/reporting/labs/csv", file: "labs.csv" },
    { name: "Medical Records", path: "/reporting/medical-records/csv", file: "records.csv" },
  ];

  const maternityReports = [
    { name: "Antenatal", path: "/reporting/antenatal/csv", file: "antenatal.csv" },
    { name: "Abortions", path: "/reporting/abortions/csv", file: "abortions.csv" },
    { name: "Deliveries", path: "/reporting/deliveries/csv", file: "deliveries.csv" },
    { name: "Postnatal", path: "/reporting/postnatal/csv", file: "postnatal.csv" },
    { name: "Referrals", path: "/reporting/referrals/csv", file: "referrals.csv" },
  ];

  return (
    <div className="report-container">
      <h2>📊 Reports Dashboard</h2>

      {/* FILTERS */}
      <div className="card">
        <div className="filters">
          <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
          <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />

          <select value={unit} onChange={(e) => setUnit(e.target.value)}>
            <option value="">All Units</option>
            {Array.isArray(units) &&
              units.map((u) => (
                <option key={u._id} value={u._id}>
                  {u.name}
                </option>
              ))}
          </select>

          <input
            placeholder="Search..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
      </div>

      {/* REPORTS */}
      {[...reports, ...maternityReports].map((r) => (
        <div key={r.name} className="card">
          <h4>{r.name}</h4>

          <button onClick={() => previewReport(r.path, r.name, r.file)}>
            Preview
          </button>

          <button onClick={() => downloadCSV(r.path, r.file)}>
            Download CSV
          </button>
        </div>
      ))}

      {/* PREVIEW MODAL */}
      {showPreview && (
        <div className="modal">
          <div className="modal-content">
            <h3>{previewTitle}</h3>

            <table>
              <thead>
                <tr>
                  {Array.isArray(previewData) &&
                    previewData.length > 0 &&
                    Object.keys(previewData[0]).map((k) => (
                      <th key={k}>{k}</th>
                    ))}
                </tr>
              </thead>

              <tbody>
                {Array.isArray(previewData) &&
                  previewData.map((row, i) => (
                    <tr key={i}>
                      {Object.values(row).map((v, j) => (
                        <td key={j}>{String(v)}</td>
                      ))}
                    </tr>
                  ))}
              </tbody>
            </table>

            <button onClick={() => setShowPreview(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Reporting;