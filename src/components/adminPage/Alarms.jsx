import React, { useState } from "react";

const alarmsMock = [
  {
    id: 1,
    probe: "Bleik2",
    serial: "87273C66",
    type: "Jamming",
    start: "Sep 23, 2022 11:53:39",
    stop: "Sep 23, 2022 11:55:43",
    duration: "00:02:04",
  },
  {
    id: 2,
    probe: "Bleik",
    serial: "4C4B6130",
    type: "Jamming",
    start: "Sep 23, 2022 11:54:00",
    stop: "Sep 23, 2022 11:55:28",
    duration: "00:01:28",
  },
  {
    id: 3,
    probe: "In-car probe",
    serial: "A6A18340",
    type: "Spoofing",
    start: "Sep 23, 2022 11:22:16",
    stop: "Sep 23, 2022 11:40:42",
    duration: "00:18:26",
  },
  {
    id: 4,
    probe: "Bleik",
    serial: "4C4B6130",
    type: "Low Time Accuracy",
    start: "Sep 23, 2022 11:40:53",
    stop: "Sep 23, 2022 11:40:54",
    duration: "00:00:01",
  },
];

const typeColor = {
  Jamming: "text-orange-400",
  Spoofing: "text-red-500",
  "Low Time Accuracy": "text-purple-400",
};

const typeIcon = {
  Jamming: <span className="inline-block w-3 h-3 rounded-full bg-orange-400" />,
  Spoofing: <span className="inline-block w-3 h-3 rounded-full bg-red-500" />,
  "Low Time Accuracy": (
    <span className="inline-block w-3 h-3 rounded-full bg-purple-400" />
  ),
};

// Hàm chuyển "00:02:04" -> 124 giây
const parseDurationToSeconds = (duration) => {
  const [h, m, s] = duration.split(":").map(Number);
  return h * 3600 + m * 60 + s;
};

export default function Alarms() {
  const [alarms, setAlarms] = useState(alarmsMock);
  const [filter, setFilter] = useState("");
  const [type, setType] = useState("");
  const [minDuration, setMinDuration] = useState("");

  const filteredAlarms = alarms.filter((a) => {
    const matchesFilter = a.probe.toLowerCase().includes(filter.toLowerCase());
    const matchesType = type ? a.type === type : true;
    const durationSeconds = parseDurationToSeconds(a.duration);
    const matchesMinDuration = minDuration
      ? durationSeconds >= Number(minDuration)
      : true;
    return matchesFilter && matchesType && matchesMinDuration;
  });

  return (
    <div className="text-white bg-neutral-900 min-h-screen p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-3">
          <input
            placeholder="Filter"
            className="bg-neutral-800 text-white border border-neutral-700 rounded px-3 py-2 w-48"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <select
            className="bg-neutral-800 border border-neutral-700 rounded px-3 py-2 text-white
             outline-none focus:ring-0 focus:border-neutral-500 w-48
             [color-scheme:dark]"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">Type</option>
            <option value="Jamming">Jamming</option>
            <option value="Spoofing">Spoofing</option>
            <option value="Low Time Accuracy">Low Time Accuracy</option>
          </select>

          <button className="bg-neutral-800 border border-neutral-700 rounded px-3 py-2 text-white">
            Date Range
          </button>
        </div>

        {/* Ô nhập thời lượng tối thiểu */}
        <input
          placeholder="Min duration (seconds)"
          className="bg-neutral-800 text-white border border-neutral-700 rounded px-3 py-2 w-50"
          value={minDuration}
          onChange={(e) => setMinDuration(e.target.value)}
          type="number"
          min="0"
        />
      </div>

      <div className="bg-neutral-800 border border-neutral-700 rounded-2xl shadow-lg overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="text-neutral-400 text-sm border-b border-neutral-700">
            <tr>
              <th className="py-3 pl-6">PROBE</th>
              <th className="py-3">TYPE</th>
              <th className="py-3">EVENT START</th>
              <th className="py-3">EVENT STOP</th>
              <th className="py-3 pr-6">DURATION</th>
            </tr>
          </thead>
          <tbody>
            {filteredAlarms.map((a) => (
              <tr
                key={a.id}
                className="border-l-4 border-red-600 hover:bg-neutral-700 transition"
              >
                <td className="py-4 pl-6">
                  <div className="flex flex-col leading-tight">
                    <span>{a.probe}</span>
                    <span className="text-xs text-neutral-400">{a.serial}</span>
                  </div>
                </td>
                <td
                  className={`py-4 flex items-center gap-2 ${
                    typeColor[a.type]
                  }`}
                >
                  {typeIcon[a.type]} {a.type}
                </td>
                <td className="py-4">{a.start}</td>
                <td className="py-4">{a.stop}</td>
                <td className="py-4 pr-6">{a.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
