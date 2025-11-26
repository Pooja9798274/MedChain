// src/pages/ScannerResult.jsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function ScannerResult() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const base = state?.result || {
    name: "",
    batch: "",
    expiry: "",
    authenticityScore: 0.6,
  };

  const [form, setForm] = useState({
    name: base.name,
    batch: base.batch,
    expiry: base.expiry,
    quantity: 30,
  });

  const score = base.authenticityScore;
  let statusColor = "bg-amber-100 text-amber-700";
  let label = "Needs Manual Review";
  if (score >= 0.9) {
    statusColor = "bg-emerald-100 text-emerald-700";
    label = "Authentic";
  } else if (score < 0.6) {
    statusColor = "bg-red-100 text-red-700";
    label = "Suspicious";
  }

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const confirm = () => {
    // for now just go to inventory
    navigate("/inventory");
  };

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">AI Scan Result</h2>
        <p className="text-sm text-slate-600">
          Review and edit extracted values before adding to inventory.
        </p>
      </div>

      <motion.div
        className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 space-y-5"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Authenticity score</p>
            <p className="text-lg font-semibold text-slate-900">
              {(score * 100).toFixed(0)}%
            </p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor}`}
          >
            {label}
          </span>
        </div>

        <div className="space-y-3">
          <Field
            label="Medicine name"
            name="name"
            value={form.name}
            onChange={update}
          />
          <div className="grid grid-cols-2 gap-3">
            <Field
              label="Batch"
              name="batch"
              value={form.batch}
              onChange={update}
            />
            <Field
              label="Expiry date"
              name="expiry"
              type="date"
              value={form.expiry}
              onChange={update}
            />
          </div>
          <Field
            label="Quantity (units)"
            name="quantity"
            type="number"
            value={form.quantity}
            onChange={update}
          />
        </div>

        <button
          onClick={confirm}
          className="w-full mt-4 px-6 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold shadow-md hover:bg-blue-700"
        >
          Confirm & Add to Inventory
        </button>
      </motion.div>
    </div>
  );
}

function Field({ label, ...props }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-600 mb-1">
        {label}
      </label>
      <input
        {...props}
        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40"
      />
    </div>
  );
}
