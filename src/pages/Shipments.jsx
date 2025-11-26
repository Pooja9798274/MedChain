// src/pages/Shipments.jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { mockShipments } from "../utils/mockData";
import { FiThermometer, FiDroplet, FiActivity, FiTruck } from "react-icons/fi";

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

export default function Shipments() {
  const statusClasses = {
    Safe: "bg-emerald-100 text-emerald-700",
    Warning: "bg-amber-100 text-amber-700",
    Critical: "bg-red-100 text-red-700",
  };

  return (
    <motion.div
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
             IoT Smart Sensors
          </h2>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            Live integrity monitoring for temperature-sensitive medicines across
            the MediChain network. Each card represents a shipment tracked by
            on-chain events and IoT devices.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-4 py-1.5 text-xs shadow-lg shadow-slate-900/10">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Real-time sensor stream (simulated)</span>
        </div>
      </div>

      {/* GRID */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        variants={containerVariants}
      >
        {mockShipments.map((s) => {
          const pillClass = statusClasses[s.status] || statusClasses.Safe;

          return (
            <motion.div
              key={s.id}
              variants={cardVariants}
              whileHover={{
                y: -4,
                scale: 1.01,
                boxShadow: "0 20px 45px rgba(15,23,42,0.16)",
              }}
              className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-sky-50 shadow-sm cursor-pointer"
            >
              {/* subtle glass layer */}
              <div className="absolute inset-0 pointer-events-none bg-white/30 backdrop-blur-[2px]" />

              <Link to={`/shipments/${s.id}`} className="relative block p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs text-slate-500 mb-1">
                      <FiTruck className="w-4 h-4 text-slate-400" />
                      <span className="uppercase tracking-wide font-semibold">
                        Shipment
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-slate-900">{s.id}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {s.route}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold shadow-sm ${pillClass}`}
                  >
                    {s.status}
                  </span>
                </div>

                {/* mini metrics */}
                <div className="grid grid-cols-3 gap-3 mt-2">
                  <div className="rounded-xl bg-white/60 border border-slate-100 p-3 flex flex-col gap-1">
                    <div className="flex items-center gap-1 text-[11px] text-slate-500">
                      <FiThermometer className="w-3 h-3" />
                      <span>Temp</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">
                      {s.lastTemperature.toFixed(1)} °C
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/60 border border-slate-100 p-3 flex flex-col gap-1">
                    <div className="flex items-center gap-1 text-[11px] text-slate-500">
                      <FiDroplet className="w-3 h-3" />
                      <span>Humidity</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">
                      {s.lastHumidity.toFixed(1)} %
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/60 border border-slate-100 p-3 flex flex-col gap-1">
                    <div className="flex items-center gap-1 text-[11px] text-slate-500">
                      <FiActivity className="w-3 h-3" />
                      <span>Vibration</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">
                      {s.vibration.toFixed(2)} g
                    </p>
                  </div>
                </div>

                <p className="mt-2 text-[11px] text-slate-500">
                  Tap to open live stream and sensor history.
                </p>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
