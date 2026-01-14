import React, { useEffect, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function StatusSummaryChart() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("http://localhost:8080/analytics/status-summary")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch status summary");
        }
        return res.json();
      })
      .then((data) => {
        setSummary(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Status summary error:", err);
        setError(true);
        setLoading(false);
      });
  }, []);

  
  //   STABLE RENDER STATES

  if (loading) {
    return <p>Loading status summary...</p>;
  }

  if (error || !summary) {
    return <p>Status summary unavailable</p>;
  }

  const success = summary.SUCCESS || 0;
  const failed = summary.FAILED || 0;
  const pending = summary.PENDING || 0;

  const total = success + failed + pending;

  if (total === 0) {
    return <p>No transaction data available</p>;
  }

  const data = {
    labels: ["FAILED", "PENDING", "SUCCESS"],
    datasets: [
      {
        data: [failed, pending, success],
        backgroundColor: ["#f44336", "#ffc107", "#4caf50"],
        borderWidth: 2
      }
    ]
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "420px",
        height: "320px",
        margin: "0 auto"
      }}
    >
      <Doughnut
        data={data}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          }
        }}
      />

      {/* Custom legend */}
      <div style={{ textAlign: "center", marginTop: "12px" }}>
        <span style={{ color: "#f44336", marginRight: "12px" }}>
          ■ FAILED ({failed})
        </span>
        <span style={{ color: "#ffc107", marginRight: "12px" }}>
          ■ PENDING ({pending})
        </span>
        <span style={{ color: "#4caf50" }}>
          ■ SUCCESS ({success})
        </span>
      </div>
    </div>
  );
}

export default StatusSummaryChart;
