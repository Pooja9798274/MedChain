// src/pages/ShipmentDetails.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FiThermometer, FiDroplet, FiActivity, FiClock, FiArrowLeft } from "react-icons/fi";

import { mockShipments } from "../utils/mockData";
import {
  computeStatus,
  generateHistory,
  getLiveReading,
} from "../utils/iotEngine";

const containerVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { when: "beforeChildren", staggerChildren: 0.06 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export default function ShipmentDetails() {
  const { id } = useParams();

  // FIXED: SAFE matching — ignores dashes, spaces, case
  const shipment = useMemo(
    () =>
      mockShipments.find(
        (s) =>
          s.id.replace(/[-\s]/g, "").toLowerCase() ===
          id.replace(/[-\s]/g, "").toLowerCase()
      ),
    [id]
  );

  // Debug (optional)
  console.log("URL ID:", id);
  console.log("FOUND SHIPMENT:", shipment);

  const [history, setHistory] = useState(() => generateHistory());
  const [reading, setReading] = useState(history[history.length - 1]);
  const [secondsSinceUpdate, setSecondsSinceUpdate] = useState(0);

  useEffect(() => {
    const sensorInterval = setInterval(() => {
      setReading((prev) => {
        const next = getLiveReading(prev);
        setHistory((prevHist) => [...prevHist.slice(-19), next]);
        setSecondsSinceUpdate(0);
        return next;
      });
    }, 5000);

    const timerInterval = setInterval(
      () => setSecondsSinceUpdate((s) => s + 1),
      1000
    );

    return () => {
      clearInterval(sensorInterval);
      clearInterval(timerInterval);
    };
  }, []);

  // ❗ If no shipment found
  if (!shipment) {
    return (
      <p className="mt-10 text-center text-slate-500">
        Shipment not found.{" "}
        <Link to="/shipments" className="text-blue-600 underline">
          Back to list
        </Link>
      </p>
    );
  }

  const status = computeStatus(reading.temperature, reading.humidity);

  const statusColor =
    status === "Safe"
      ? "bg-emerald-100 text-emerald-700"
      : status === "Warning"
      ? "bg-amber-100 text-amber-700"
      : "bg-red-100 text-red-700";

  const vibrationCritical = reading.vibration > 1.0;
  const vibrationWarning = reading.vibration > 0.7 && reading.vibration <= 1.0;

  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-2">
          <Link
            to="/shipments"
            className="inline-flex items-center gap-1 text-blue-600 text-xs hover:underline"
          >
            <FiArrowLeft className="w-3 h-3" /> Back to shipments
          </Link>

          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
            Shipment {shipment.id}
          </h2>

          <p className="text-sm text-slate-600">
            {shipment.medicine} • {shipment.route}
          </p>
        </div>

        <div className="flex flex-col items-end gap-2">
          <span
            className={`px-4 py-1 rounded-full text-sm font-semibold ${statusColor}`}
          >
            {status}
          </span>

          <p className="text-[11px] text-slate-500">
            Last updated{" "}
            <span className="font-semibold">{secondsSinceUpdate}s</span> ago
          </p>
        </div>
      </div>

      {/* MAIN CARD */}
      <motion.div
        className="bg-gradient-to-br from-slate-50 via-white to-sky-50 rounded-2xl shadow-lg border border-slate-200 p-6 lg:p-8 space-y-6"
        variants={cardVariants}
      >
        {/* QUICK METRIC CARDS */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-4"
          variants={containerVariants}
        >
          <MetricCard
            icon={<FiThermometer className="w-5 h-5" />}
            label="Temperature"
            value={`${reading.temperature.toFixed(1)} °C`}
            sub="Target: 2–25 °C"
          />

          <MetricCard
            icon={<FiDroplet className="w-5 h-5" />}
            label="Humidity"
            value={`${reading.humidity.toFixed(1)} %`}
            sub="Target: 40–60 %"
          />

          <MetricCard
            icon={<FiActivity className="w-5 h-5" />}
            label="Vibration"
            value={`${reading.vibration.toFixed(2)} g`}
            sub={
              vibrationCritical
                ? "High shock detected"
                : vibrationWarning
                ? "Elevated vibration"
                : "Within safe range"
            }
          />

          <MetricCard
            icon={<FiClock className="w-5 h-5" />}
            label="Timestamp"
            value={reading.timestamp}
            sub="Sensor gateway time"
          />
        </motion.div>

        {/* CHART + INTEGRITY PANEL */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* CHART */}
          <motion.div
            className="lg:col-span-2 h-64 bg-white/70 rounded-2xl border border-slate-200 p-4 shadow-sm"
            variants={cardVariants}
          >
            <p className="text-sm font-semibold text-slate-700 mb-1">
              Temperature & Humidity Trend
            </p>
            <p className="text-[11px] text-slate-400 mb-3">
              Rolling window of last 20 readings
            </p>

            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history}>
                <XAxis dataKey="time" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="temperature"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={false}
                />

                <Line
                  type="monotone"
                  dataKey="humidity"
                  stroke="#14b8a6"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* HANDLING INTEGRITY */}
          <motion.div
            className="bg-white/80 rounded-2xl border border-slate-200 p-4 shadow-sm"
            variants={cardVariants}
          >
            <p className="text-sm font-semibold text-slate-700 mb-2">
              Handling Integrity
            </p>

            {/* Temp strip */}
            <div className="mb-4">
              <p className="text-[11px] text-slate-500 flex justify-between">
                Thermal Stability
                <span>{reading.temperature.toFixed(1)} °C</span>
              </p>

              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${
                    status === "Critical"
                      ? "bg-red-400"
                      : status === "Warning"
                      ? "bg-amber-400"
                      : "bg-emerald-400"
                  }`}
                  style={{
                    width:
                      status === "Critical"
                        ? "100%"
                        : status === "Warning"
                        ? "60%"
                        : "35%",
                  }}
                />
              </div>
            </div>

            {/* Vibration strip */}
            <div className="mb-4">
              <p className="text-[11px] text-slate-500 flex justify-between">
                Shock / Vibration
                <span>{reading.vibration.toFixed(2)} g</span>
              </p>

              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${
                    vibrationCritical
                      ? "bg-red-400"
                      : vibrationWarning
                      ? "bg-amber-400"
                      : "bg-emerald-400"
                  }`}
                  style={{
                    width:
                      vibrationCritical
                        ? "100%"
                        : vibrationWarning
                        ? "70%"
                        : "40%",
                  }}
                />
              </div>
            </div>

            <p className="text-[11px] text-slate-500">
              Overall integrity:{" "}
              <span
                className={
                  status === "Critical"
                    ? "text-red-600 font-semibold"
                    : status === "Warning"
                    ? "text-amber-600 font-semibold"
                    : "text-emerald-600 font-semibold"
                }
              >
                {status === "Critical"
                  ? "Critical – Immediate attention needed"
                  : status === "Warning"
                  ? "Warning – Monitor closely"
                  : "Healthy – Within safe limits"}
              </span>
            </p>
          </motion.div>
        </div>

        {/* EVENT LOG */}
        <motion.div variants={cardVariants}>
          <p className="text-sm font-semibold text-slate-700 mb-2">
            Recent Sensor Events
          </p>

          <ul className="space-y-2">
            {history.slice(-8).reverse().map((h, idx) => {
              const lvl = computeStatus(h.temperature, h.humidity);

              const tone =
                lvl === "Critical"
                  ? "text-red-600"
                  : lvl === "Warning"
                  ? "text-amber-600"
                  : "text-emerald-600";

              const label =
                lvl === "Critical"
                  ? "Spike"
                  : lvl === "Warning"
                  ? "Elevated"
                  : "Stable";

              return (
                <li
                  key={idx}
                  className="p-3 bg-white/90 border border-slate-200 rounded-xl shadow-sm flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs text-slate-700">
                      <span className="font-semibold">
                        {h.temperature.toFixed(1)}°C
                      </span>{" "}
                      • {h.humidity.toFixed(1)}%
                    </p>

                    <p className="text-[11px] text-slate-500">
                      {h.timestamp}
                    </p>
                  </div>

                  <span className={`text-[11px] font-semibold ${tone}`}>
                    {label}
                  </span>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function MetricCard({ icon, label, value, sub }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -3, scale: 1.01 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 via-white to-slate-50 border border-slate-100 shadow-sm ring-1 ring-slate-200"
    >
      <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] pointer-events-none" />

      <div className="relative p-4 space-y-2">
        <div className="inline-flex items-center gap-2 text-[11px] text-slate-500">
          {/* colorful icon badge */}
<span
  className={`p-2 rounded-xl shadow-md shadow-slate-900/10 
    ${
      label === "Temperature"
        ? "bg-gradient-to-br from-red-400 to-orange-500 text-white"
        : label === "Humidity"
        ? "bg-gradient-to-br from-sky-400 to-blue-500 text-white"
        : label === "Vibration"
        ? "bg-gradient-to-br from-purple-400 to-indigo-500 text-white"
        : "bg-gradient-to-br from-teal-400 to-cyan-500 text-white"
    }
  `}
>
  {icon}
</span>

          <span className="uppercase tracking-wide">{label}</span>
        </div>

        <p className="text-lg font-semibold text-slate-900">{value}</p>
        <p className="text-[11px] text-slate-500">{sub}</p>
      </div>
    </motion.div>
  );
}
