import React, { useEffect, useState } from "react";
import axios from "axios";

function AuditLogPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:8080/audit-logs")
      .then(res => {
        setLogs(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Audit log fetch failed", err);
        setLogs([]);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading audit logs...</p>;

  return (
    <div className="app-container">
      <h2>Audit Logs</h2>

      <table className="transaction-table">
        <thead>
          <tr>
            <th>Action</th>
            <th>Actor</th>
            <th>Details</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {logs.length === 0 && (
            <tr>
              <td colSpan="4">No audit logs found</td>
            </tr>
          )}

          {logs.map(log => (
            <tr key={log.id}>
              <td>{log.action}</td>
              <td>{log.actor}</td>
              <td>{log.details}</td>
              <td>{new Date(log.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AuditLogPage;
