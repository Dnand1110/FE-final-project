import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const data = {
  labels: Array.from(
    { length: 30 },
    (_, i) => `14:${45 + Math.floor(i / 2)}:${(i % 2) * 30}`
  ),
  datasets: [
    {
      label: "PPS Offset (ns)",
      data: Array.from({ length: 30 }, () => Math.random() * 200 - 100),
      borderColor: "#22d3ee",
      borderWidth: 2,
      pointRadius: 0,
      tension: 0.4,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: { ticks: { color: "#aaa" }, grid: { color: "#333" } },
    y: { ticks: { color: "#aaa" }, grid: { color: "#333" } },
  },
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: "#1f2937",
      titleColor: "#fff",
      bodyColor: "#fff",
      borderColor: "#333",
      borderWidth: 1,
    },
  },
};

export default function PPSOffsetChart() {
  return (
    <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-4 shadow-md">
      <h3 className="font-semibold text-sm text-neutral-300 mb-3">
        PPS Offset (ns)
      </h3>
      <div className="h-64">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
