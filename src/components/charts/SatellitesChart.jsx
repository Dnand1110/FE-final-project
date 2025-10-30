import React from "react";
import { Line } from "react-chartjs-2";

const data = {
  labels: Array.from({ length: 10 }, (_, i) => `14:${45 + i}`),
  datasets: [
    {
      label: "GPS",
      data: Array.from({ length: 10 }, () => 12),
      borderColor: "#22d3ee",
      borderWidth: 2,
      pointRadius: 0,
    },
    {
      label: "GLO",
      data: Array.from({ length: 10 }, () => 8),
      borderColor: "#facc15",
      borderWidth: 2,
      pointRadius: 0,
    },
    {
      label: "GAL",
      data: Array.from({ length: 10 }, () => 7),
      borderColor: "#a855f7",
      borderWidth: 2,
      pointRadius: 0,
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
    legend: {
      labels: { color: "#aaa" },
    },
    tooltip: {
      backgroundColor: "#1f2937",
      titleColor: "#fff",
      bodyColor: "#fff",
    },
  },
};

export default function SatellitesChart() {
  return (
    <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-4 shadow-md">
      <h3 className="font-semibold text-sm text-neutral-300 mb-3">
        Number of Satellites vs GNSS
      </h3>
      <div className="h-64">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
