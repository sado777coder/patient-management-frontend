import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [openGroups, setOpenGroups] = useState({});
  const navigate = useNavigate();

  let currentUser = null;

  try {
    const storedUser = localStorage.getItem("user");
    currentUser = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    currentUser = null;
  }

  const role = currentUser?.role;

  const toggleGroup = (group) => {
    setOpenGroups((prev) => ({
      ...prev,
      [group]: !prev[group],
    }));
  };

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
        {
          name: "Appointments",
          path: "/dashboard/appointments",
        },
        {
          name: "Queue",
          path: "/dashboard/queue",
        },
        {
          name: "Add To Queue",
          path: "/dashboard/queue/add",
        },
        {
          name: "Queue Dashboard",
          path: "/dashboard/queue/dashboard",
        },
      ],
    },

    {
      title: "Maternity",
      items: [
        {
          name: "Pregnancies",
          path: "/dashboard/maternity/pregnancies",
        },
        {
          name: "Antenatal Visits",
          path: "/dashboard/maternity/antenatal",
        },
        {
          name: "Deliveries",
          path: "/dashboard/maternity/deliveries",
        },
        {
          name: "Postnatal Visits",
          path: "/dashboard/maternityLifeCycle/postnatal",
        },
        {
          name: "Abortions",
          path: "/dashboard/maternityLifeCycle/abortions",
        },
        {
          name: "Referrals",
          path: "/dashboard/maternityLifeCycle/referrals",
        },
      ],
    },

    {
      title: "Inpatient",
      items: [
        {
          name: "Admissions",
          path: "/dashboard/admissions",
        },
        {
          name: "Beds",
          path: "/dashboard/beds",
        },
        {
          name: "Ward View",
          path: "/dashboard/ward-view",
        },
        {
          name: "Discharge",
          path: "/dashboard/discharge",
        },
        {
          name: "Bed Analytics",
          path: "/dashboard/bed-analytics",
        },
      ],
    },

    {
      title: "Administration",
      items: [
        {
          name: "Units",
          path: "/dashboard/units",
        },

        ...(role === "admin" || role === "super_admin"
          ? [
              {
                name: "Users",
                path: "/dashboard/users",
              },
            ]
          : []),

        ...(role === "super_admin"
          ? [
              {
                name: "Hospitals",
                path: "/dashboard/hospitals",
              },
            ]
          : []),

        ...(role === "admin" || role === "super_admin"
          ? [
              {
                name: "Audit Logs",
                path: "/dashboard/audit-logs",
              },
            ]
          : []),
      ],
    },

    {
      title: "Reports",
      items: [
        {
          name: "Reports",
          path: "/dashboard/reports",
        },
      ],
    },
  ];

  return (
    <div className={`dashboard-app ${collapsed ? "collapsed" : ""}`}>
      <aside className="sidebar">
        <h2>Hospital PMS</h2>

        {currentUser && (
          <div className="user-info">
            <strong>{currentUser.name}</strong>
            <span>{currentUser.role}</span>
          </div>
        )}

        {navGroups.map((group) => {
          if (group.items.length === 0) {
            return null;
          }

          return (
            <div key={group.title} className="group">
              <div
                className="group-title"
                onClick={() => toggleGroup(group.title)}
              >
                {group.title}

                <span>
                  {openGroups[group.title] ? "▼" : "▶"}
                </span>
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
          );
        })}

        <button
          className="collapse-button"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? "→" : "←"}
        </button>
      </aside>

      <div className="main-content">
        <Outlet />
      </div>

      <style>{`
        .dashboard-app {
          display: flex;
          min-height: 100vh;
        }

        .sidebar {
          width: 240px;
          background: #007bff;
          color: white;
          padding: 15px;
          overflow-y: auto;
          height: 100vh;
          box-sizing: border-box;
          position: sticky;
          top: 0;
        }

        .dashboard-app.collapsed .sidebar {
          width: 70px;
        }

        .dashboard-app.collapsed .sidebar h2,
        .dashboard-app.collapsed .group-title,
        .dashboard-app.collapsed .user-info {
          display: none;
        }

        .user-info {
          padding: 10px;
          margin-bottom: 15px;
          background: rgba(255, 255, 255, 0.12);
          border-radius: 6px;
        }

        .user-info strong {
          display: block;
        }

        .user-info span {
          display: block;
          margin-top: 4px;
          font-size: 12px;
          opacity: 0.85;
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
          background: rgba(255, 255, 255, 0.1);
          border-radius: 5px;
        }

        ul {
          list-style: none;
          padding-left: 10px;
          margin-top: 8px;
        }

        li {
          cursor: pointer;
          padding: 7px;
          border-radius: 4px;
        }

        li:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        .main-content {
          flex: 1;
          padding: 20px;
          min-width: 0;
        }

        .collapse-button {
          margin-top: 20px;
          width: 100%;
          background: rgba(255, 255, 255, 0.15);
          color: white;
          border: none;
          padding: 10px;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}

export default DashboardLayout;