import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [openGroups, setOpenGroups] = useState({});
  const navigate = useNavigate();

  const toggleGroup = (group) => {
    setOpenGroups((prev) => ({
      ...prev,
      [group]: !prev[group],
    }));
  };

  //  GROUPED NAV 
  const navGroups = [
    {
      title: "Clinical",
      items: [
        { name: "Patients", path: "/dashboard/patients" },
        { name: "Visits", path: "/dashboard/visits" },
        { name: "Triage", path: "/dashboard/triage" },
        { name: "Diagnoses", path: "/dashboard/diagnoses" },
        { name: "Prescriptions", path: "/dashboard/prescriptions" },
        { name: "Medical Records", path: "/dashboard/records" },
      ],
    },
    {
      title: "Laboratory",
      items: [
        { name: "Lab Orders", path: "/dashboard/lab-orders" },
        { name: "Lab Results", path: "/dashboard/lab-results" },
      ],
    },
    {
      title: "Pharmacy",
      items: [
        { name: "Dispense", path: "/dashboard/dispense" },
        { name: "Medications", path: "/dashboard/medications" },
        { name: "Medication Stock", path: "/dashboard/stock" },
      ],
    },
    {
      title: "Billing",
      items: [
        { name: "Billing", path: "/dashboard/billing" },
        { name: "Insurance", path: "/dashboard/insurance" },
        { name: "Payments", path: "/dashboard/payments" },
      ],
    },
    {
      title: "Appointments & Queue",
      items: [
        { name: "Appointments", path: "/dashboard/appointments" },
        { name: "Queue", path: "/dashboard/queue" },
        { name: "Add To Queue", path: "/dashboard/queue/add" },
        { name: "Queue Dashboard", path: "/dashboard/queue/dashboard" },
      ],
    },
    {
      title: "Maternity",
      items: [
        { name: "Pregnancies", path: "/dashboard/maternity/pregnancies" },
        { name: "Antenatal Visits", path: "/dashboard/maternity/antenatal" },
        { name: "Deliveries", path: "/dashboard/maternity/deliveries" },
        { name: "Postnatal Visits", path: "/dashboard/maternityLifeCycle/postnatal" },
        { name: "Abortions", path: "/dashboard/maternityLifeCycle/abortions" },
        { name: "Referrals", path: "/dashboard/maternityLifeCycle/referrals" },
      ],
    },
    {
      title: "Inpatient",
      items: [
        { name: "Admissions", path: "/dashboard/admissions" },
        { name: "Beds", path: "/dashboard/beds" },
        { name: "Ward View", path: "/dashboard/ward-view" },
        { name: "Discharge", path: "/dashboard/discharge" },
        { name: "Bed Analytics", path: "/dashboard/bed-analytics" },
      ],
    },
    {
      title: "Administration",
      items: [
        { name: "Units", path: "/dashboard/units" },
        { name: "Users", path: "/dashboard/users" },
        { name: "Hospitals", path: "/dashboard/hospitals" },
        { name: "Audit Logs", path: "/dashboard/audit-logs" },
      ],
    },
    {
      title: "Reports",
      items: [{ name: "Reports", path: "/dashboard/reports" }],
    },
  ];

  return (
    <div className={`dashboard-app ${collapsed ? "collapsed" : ""}`}>

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>Hospital PMS</h2>

        {navGroups.map((group) => (
          <div key={group.title} className="group">
            <div
              className="group-title"
              onClick={() => toggleGroup(group.title)}
            >
              {group.title}
              <span>{openGroups[group.title] ? "▼" : "▶"}</span>
            </div>

            {openGroups[group.title] && (
              <ul>
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    onClick={() => navigate(item.path)}
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}

        <button onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? "➡️" : "⬅️"}
        </button>
      </aside>

      {/* MAIN */}
      <div className="main-content">
        <Outlet />
      </div>

      {/* STYLE */}
      <style>{`
        .dashboard-app {
          display: flex;
        }

        .sidebar {
          width: 240px;
          background: #007bff;
          color: white;
          padding: 15px;
          overflow-y: auto;
          height: 100vh;
        }

        .group {
          margin-bottom: 15px;
        }

        .group-title {
          font-weight: bold;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          padding: 8px;
          background: rgba(255,255,255,0.1);
          border-radius: 5px;
        }

        ul {
          list-style: none;
          padding-left: 10px;
          margin-top: 8px;
        }

        li {
          cursor: pointer;
          padding: 6px;
          border-radius: 4px;
        }

        li:hover {
          background: rgba(255,255,255,0.2);
        }

        .main-content {
          flex: 1;
          padding: 20px;
        }
      `}</style>
    </div>
  );
}

export default DashboardLayout;