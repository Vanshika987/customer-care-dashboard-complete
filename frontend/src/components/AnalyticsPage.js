import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const API_BASE = "http://localhost:8080/analytics";
const REPORT_BASE = "http://localhost:8080/reports";

const COLORS = {
  SUCCESS: "#4CAF50",
  FAILED: "#F44336",
  PENDING: "#FFC107"
};

function AnalyticsPage() {
  const [statusData, setStatusData] = useState([]);
  const [loading, setLoading] = useState(false);

  // 📅 shared date picker state
  const [selectedDate, setSelectedDate] = useState("");

  useEffect(() => {
    fetchStatusSummary();
  }, []);

  const normalizeStatus = (status) =>
    String(status || "").toUpperCase();

  
  //   STATUS SUMMARY (Pie)
  
  const fetchStatusSummary = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/status-summary`);

      let formatted = [];

      if (Array.isArray(res.data)) {
        formatted = res.data.map(item => ({
          name: normalizeStatus(item.status),
          value: Number(item.count || item.value || 0)
        }));
      } else if (typeof res.data === "object" && res.data !== null) {
        formatted = Object.entries(res.data).map(([key, value]) => ({
          name: normalizeStatus(key),
          value: Number(value)
        }));
      }

      formatted = formatted.filter(
        item =>
          ["SUCCESS", "FAILED", "PENDING"].includes(item.name) &&
          item.value > 0
      );

      setStatusData(formatted);
    } catch (err) {
      console.error("Status summary fetch failed", err);
      setStatusData([]);
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     DATE HELPERS
  ========================= */
  const formatDate = (date) =>
    date.toISOString().split("T")[0];

  const subtractDays = (baseDate, days) => {
    const d = new Date(baseDate);
    d.setDate(d.getDate() - days);
    return d;
  };

  /* =========================
     CSV DOWNLOAD
  ========================= */
  const downloadCsv = async (url, filename) => {
    try {
      const response = await axios.get(url, {
        responseType: "blob"
      });

      const blob = new Blob([response.data], {
        type: "text/csv"
      });

      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = filename;
      link.click();
    } catch (err) {
      console.error("CSV download failed", err);
      alert("Failed to download report");
    }
  };

  /* =========================
     DOWNLOAD HANDLERS
  ========================= */
  const handleDailyDownload = () => {
    if (!selectedDate) {
      alert("Please select a date");
      return;
    }

    downloadCsv(
      `${REPORT_BASE}/daily?date=${selectedDate}`,
      `daily-report-${selectedDate}.csv`
    );
  };

  const handleMonthlyDownload = () => {
    if (!selectedDate) {
      alert("Please select a date");
      return;
    }

    const end = new Date(selectedDate);
    const start = subtractDays(end, 30);

    downloadCsv(
      `${REPORT_BASE}/range?startDate=${formatDate(start)}&endDate=${formatDate(end)}`,
      `monthly-report-${selectedDate}.csv`
    );
  };

  const handleYearlyDownload = () => {
    if (!selectedDate) {
      alert("Please select a date");
      return;
    }

    const end = new Date(selectedDate);
    const start = subtractDays(end, 365);

    downloadCsv(
      `${REPORT_BASE}/range?startDate=${formatDate(start)}&endDate=${formatDate(end)}`,
      `yearly-report-${selectedDate}.csv`
    );
  };

  return (
    <div style={{ padding: "24px" }}>
      <h2>Analytics Dashboard</h2>

      {/* ================= DATE PICKER ================= */}
      <div style={{ margin: "16px 0" }}>
        <label style={{ marginRight: "12px" }}>
          Select Date:
        </label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      </div>

      {/* ================= CSV BUTTONS ================= */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "28px",
          flexWrap: "wrap"
        }}
      >
        <button onClick={handleDailyDownload}>
          ⬇️ Daily Report
        </button>

        <button onClick={handleMonthlyDownload}>
          ⬇️ Monthly (Last 30 Days)
        </button>

        <button onClick={handleYearlyDownload}>
          ⬇️ Yearly (Last 365 Days)
        </button>
      </div>

      {/* ================= PIE CHART ================= */}
      <h3>Transaction Status Summary</h3>

      {loading && <p>Loading analytics…</p>}

      {!loading && statusData.length === 0 && (
        <p>No analytics data available</p>
      )}

      {!loading && statusData.length > 0 && (
        <div
          style={{
            width: "100%",
            height: "420px",
            background: "#ffffff",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="45%"
                innerRadius={70}
                outerRadius={130}
                paddingAngle={3}
                label
              >
                {statusData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[entry.name]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend verticalAlign="bottom" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default AnalyticsPage;
