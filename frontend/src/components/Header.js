import React from "react";
import { useNavigate } from "react-router-dom";

function Header({ role, onLogout }) {
  const navigate = useNavigate();

  const canViewAnalytics =
    role === "SUPERVISOR" || role === "ADMIN";

  const canViewAuditLogs =
    role === "ADMIN";

  const disabledStyle = {
    opacity: 0.5,
    cursor: "not-allowed"
  };

  return (
    <div
      style={{
        background: "#1e3a8a",
        padding: "14px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white"
      }}
    >
      <h2 style={{ margin: 0 }}>
        Customer Care Dashboard
      </h2>

      <div style={{ display: "flex", gap: "12px" }}>
        {/* Analytics */}
        <button
          onClick={() => canViewAnalytics && navigate("/analytics")}
          disabled={!canViewAnalytics}
          style={!canViewAnalytics ? disabledStyle : {}}
        >
          Analytics
        </button>

        {/* Audit Logs */}
        <button
          onClick={() => canViewAuditLogs && navigate("/audit-logs")}
          disabled={!canViewAuditLogs}
          style={!canViewAuditLogs ? disabledStyle : {}}
        >
          Audit Logs
        </button>

        {/* Logout */}
        <button
          onClick={onLogout}
          style={{
            background: "#ef4444",
            color: "white",
            border: "none",
            padding: "6px 12px",
            cursor: "pointer",
            borderRadius: "4px"
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Header;
