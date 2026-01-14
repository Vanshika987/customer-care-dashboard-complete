import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function FailureTrendsChart() {
  const [trendData, setTrendData] = useState([]);

  useEffect(() => {
    // ✅ CHANGE THIS URL IF YOUR BACKEND USES A DIFFERENT PATH
    const API_URL = "http://localhost:8080/transactions/failure-trend";

    fetch(API_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch failure trends");
        }
        return res.json();
      })
      .then((data) => {
        console.log("FAILURE TRENDS →", data);
        setTrendData(data || []);
      })
      .catch((err) => {
        console.error("Failure trend error:", err);
        setTrendData([]);
      });
  }, []);

  if (!trendData || trendData.length === 0) {
    return <p>No failure trend data available</p>;
  }

  const chartData = {
    labels: trendData.map((item) => item.date),
    datasets: [
      {
        label: "Failures",
        data: trendData.map((item) => item.count),
        borderColor: "#f44336",
        backgroundColor: "rgba(244,67,54,0.2)",
        tension: 0.3,
        fill: true
      }
    ]
  };

  return (
    <div style={{ height: "300px" }}>
      <Line
        data={chartData}
        options={{
          responsive: true,
          maintainAspectRatio: false
        }}
      />
    </div>
  );
}

export default FailureTrendsChart;
