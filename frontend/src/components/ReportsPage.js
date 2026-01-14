import React, { useState } from "react";

function ReportsPage() {
  const [date, setDate] = useState("");
  const [year, setYear] = useState("2025");
  const [week, setWeek] = useState("");
  const [month, setMonth] = useState("");

  const download = (url) => {
    window.open(url, "_blank");
  };

  return (
    <div className="app-container">
      <h2>Download Reports</h2>

      {/* DAILY */}
      <h4>Daily Report</h4>
      <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      <button
        onClick={() =>
          download(`http://localhost:8080/reports/daily?date=${date}`)
        }
      >
        Download
      </button>

      <hr />

      {/* WEEKLY */}
      <h4>Weekly Report</h4>
      <input
        type="number"
        placeholder="Week (1-52)"
        value={week}
        onChange={e => setWeek(e.target.value)}
      />
      <button
        onClick={() =>
          download(
            `http://localhost:8080/reports/weekly?year=${year}&week=${week}`
          )
        }
      >
        Download
      </button>

      <hr />

      {/* MONTHLY */}
      <h4>Monthly Report</h4>
      <input
        type="number"
        placeholder="Month (1-12)"
        value={month}
        onChange={e => setMonth(e.target.value)}
      />
      <button
        onClick={() =>
          download(
            `http://localhost:8080/reports/monthly?year=${year}&month=${month}`
          )
        }
      >
        Download
      </button>
    </div>
  );
}

export default ReportsPage;
