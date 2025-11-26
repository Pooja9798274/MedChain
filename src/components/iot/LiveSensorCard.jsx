import React from "react";
import { motion } from "framer-motion";

export default function LiveSensorCard({ reading }) {
  if (!reading) {
    return (
      <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-md text-center text-slate-400 text-sm">
        Waiting for sensor data…
      </div>
    );
  }

  return (
    <motion.div
      className="p-6 bg-white rounded-2xl border border-slate-200 shadow-md space-y-3"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="text-sm font-medium text-slate-700">Live Sensor Data</h3>

      <div className="space-y-2 text-xs text-slate-700">
        <p>🌡 <span className="font-medium">{reading.temperature.toFixed(1)} °C</span></p>
        <p>💧 <span className="font-medium">{reading.humidity.toFixed(1)} %</span></p>

        {reading.mode === "TRANSIT" && (
          <>
            <p>📦 Shock: {reading.shock ? "YES ⚠️" : "No"}</p>
            <p>🚪 Door: {reading.doorOpen ? "OPEN ⚠️" : "Closed"}</p>
            <p>💢 Vibration: {reading.vibration ? "High ⚠️" : "Normal"}</p>
          </>
        )}

        <p className="text-[10px] text-slate-400">
          Updated at: {reading.timestamp}
        </p>
      </div>
    </motion.div>
  );
}
