import React, { useState } from "react";
import PPSOffsetChart from "../charts/PPSOffsetChart";
import SatellitesChart from "../charts/SatellitesChart";
import PseudorangeChart from "../charts/PseudorangeChart";

export default function Charts() {
  const [timeRange, setTimeRange] = useState("1h");

  return (
    <div className="bg-neutral-900 text-white min-h-screen p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold">Charts</h2>
          <div className="flex gap-2">
            {["15min", "1h", "3h"].map((r) => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                className={`px-3 py-1 rounded-md border ${
                  timeRange === r
                    ? "bg-teal-600 border-teal-500"
                    : "border-neutral-700 bg-neutral-800 hover:bg-neutral-700"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-3">
          <input
            type="date"
            className="bg-neutral-800 text-white border border-neutral-700 rounded px-3 py-1"
          />
          <input
            type="date"
            className="bg-neutral-800 text-white border border-neutral-700 rounded px-3 py-1"
          />
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PPSOffsetChart />
        <SatellitesChart />
        <PseudorangeChart />
      </div>
    </div>
  );
}
