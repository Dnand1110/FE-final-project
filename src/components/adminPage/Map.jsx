import React, { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ZoomControl,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import deviceApi from "../../api/deviceApi";

// ====== ICONS ======
const markerGreen =
  "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png";
const markerOrange =
  "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png";
const markerRed =
  "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png";
const markerShadow =
  "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png";

const icons = {
  green: new L.Icon({
    iconUrl: markerGreen,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  }),
  orange: new L.Icon({
    iconUrl: markerOrange,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  }),
  red: new L.Icon({
    iconUrl: markerRed,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  }),
};

// Chọn màu marker dựa theo spoofing, jamming, và CN0
const getMarkerIcon = (spoofing, jamming, cn0) => {
  if (
    spoofing === "SPOOFED" ||
    jamming === "JAMMED" ||
    (cn0 !== undefined && cn0 < 35)
  )
    return icons.red;
  if (
    spoofing === "WARNING" ||
    jamming === "WARNING" ||
    (cn0 !== undefined && cn0 < 45)
  )
    return icons.orange;
  return icons.green;
};

// Chọn màu chữ trạng thái
const getStatusColor = (spoofing, jamming, cn0) => {
  if (
    spoofing === "SPOOFED" ||
    jamming === "JAMMED" ||
    (cn0 !== undefined && cn0 < 35)
  )
    return "text-red-500";
  if (
    spoofing === "WARNING" ||
    jamming === "WARNING" ||
    (cn0 !== undefined && cn0 < 45)
  )
    return "text-yellow-400";
  return "text-green-400";
};

const Map = () => {
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    const fetchDevices = async () => {
      try {
        const res = await deviceApi.getAll();
        setDevices(res.data);
      } catch (error) {
        console.error("Error fetching devices:", error);
      }
    };
    fetchDevices();
  }, []);

  return (
    <MapContainer
      center={[21.0285, 105.8542]}
      zoom={4}
      className="w-full h-screen"
      zoomControl={false}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      {devices.map((device, idx) => {
        const icon = getMarkerIcon(
          device.spoofingStatus,
          device.jammingStatus,
          device.cn0
        );
        const statusColor = getStatusColor(
          device.spoofingStatus,
          device.jammingStatus,
          device.cn0
        );

        const statusLabel =
          device.spoofingStatus === "SPOOFED" ||
          device.jammingStatus === "JAMMED" ||
          device.cn0 < 35
            ? "Critical"
            : device.spoofingStatus === "WARNING" ||
              device.jammingStatus === "WARNING" ||
              device.cn0 < 45
            ? "Warning"
            : "Normal";

        return (
          <Marker
            key={idx}
            position={[device.latitude, device.longitude]}
            icon={icon}
          >
            <Popup closeButton={false}>
              <div className="p-2 w-[220px] font-sans text-base bg-[#1a1a1a] text-white rounded-lg shadow-lg">
                <div>
                  <div className="font-semibold truncate">
                    {device.name || "Unknown device"}
                  </div>
                  <p
                    className={`flex items-center gap-1 text-sm ${statusColor} !m-0 !mb-2`}
                  >
                    <span className="w-2 h-2 rounded-full bg-current"></span>
                    {statusLabel}
                  </p>
                </div>

                <div className="text-xs text-gray-400 mb-1">
                  Quality Overview
                </div>

                <div className="mt-2 space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">Spoofing:</span>
                    <span
                      className={
                        device.spoofingStatus === "SPOOFED"
                          ? "text-red-500 font-medium"
                          : device.spoofingStatus === "WARNING"
                          ? "text-yellow-400 font-medium"
                          : "text-green-400 font-medium"
                      }
                    >
                      {device.spoofingStatus || "NONE"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">Jamming:</span>
                    <span
                      className={
                        device.jammingStatus === "JAMMED"
                          ? "text-red-500 font-medium"
                          : device.jammingStatus === "WARNING"
                          ? "text-yellow-400 font-medium"
                          : "text-green-400 font-medium"
                      }
                    >
                      {device.jammingStatus || "NONE"}
                    </span>
                  </div>
                </div>

                {/* CN0 đánh giá chất lượng */}
                <div className="text-xs mt-1 text-gray-400 ">
                  CN0 status:{" "}
                  <span className={`${statusColor} font-medium ml-1`}>
                    {device.cn0 < 35
                      ? "POOR"
                      : device.cn0 < 45
                      ? "FAIR"
                      : "GOOD"}
                  </span>
                </div>

                {/* CN0 Quality Bar */}
                <div className="mb-1 mt-2">
                  <div className="flex justify-between text-xs">
                    <span>CN0</span>
                    <span>{device.cn0 || 45} dB-Hz</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-700 rounded">
                    <div
                      className={`h-1.5 rounded ${
                        (device.cn0 || 45) >= 45
                          ? "bg-green-500"
                          : (device.cn0 || 45) >= 35
                          ? "bg-yellow-400"
                          : "bg-red-500"
                      }`}
                      style={{
                        width: `${((device.cn0 || 45) / 60) * 100}%`,
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}

      <ZoomControl position="topright" />
    </MapContainer>
  );
};

export default Map;
