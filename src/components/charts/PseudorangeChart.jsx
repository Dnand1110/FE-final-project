import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const data = {
  labels: Array.from({ length: 15 }, (_, i) => i + 1),
  datasets: [
    {
      label: "Residual (m)",
      data: Array.from({ length: 15 }, () => Math.random() * 20 - 10),
      backgroundColor: "#22d3ee",
      borderRadius: 4,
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
    },
  },
};

export default function PseudorangeChart() {
  return (
    <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-4 shadow-md lg:col-span-2">
      <h3 className="font-semibold text-sm text-neutral-300 mb-3">
        Pseudorange Residual (m)
      </h3>
      <div className="h-64">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
