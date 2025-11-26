import React from "react";
import { motion } from "framer-motion";

export default function LogList({ logs }) {
  return (
    <motion.div
      className="p-6 bg-white rounded-2xl border border-slate-200 shadow-md"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="text-sm font-semibold text-slate-700 mb-3">Event Logs</h3>

      {logs.length === 0 && (
        <p className="text-xs text-slate-400">No alerts or events yet.</p>
      )}

      <ol className="space-y-3 text-xs">
        {logs.map((log, idx) => (
          <li
            key={idx}
            className="border-l border-slate-300 pl-3"
          >
            <p className="font-medium text-slate-700">{log.message}</p>
            <p className="text-[10px] text-slate-400">{log.time}</p>
          </li>
        ))}
      </ol>
    </motion.div>
  );
}
