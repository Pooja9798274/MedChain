// src/pages/LedgerDetails.jsx
import React, { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { mockLedger, mockShipments } from "../utils/mockData";
import { formatDateTime, shortenHash, copyToClipboard } from "../utils/blockchainUtils";
import { HiClipboardCopy } from "react-icons/hi";

function StatusDot({ active }) {
  return (
    <span
      className={`w-2.5 h-2.5 rounded-full border-2 ${
        active ? "bg-blue-600 border-blue-600" : "bg-white border-slate-300"
      }`}
    />
  );
}

export default function LedgerDetails() {
  const { id } = useParams();
  const entry = useMemo(() => mockLedger.find((l) => l.id === id), [id]);
  const shipment = useMemo(
    () => mockShipments.find((s) => s.id === entry?.shipmentId),
    [entry]
  );

  if (!entry) {
    return (
      <p className="mt-10 text-center text-slate-500">
        Ledger entry not found.
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">Ledger Details</h2>
        <p className="text-sm text-slate-600 max-w-xl">
          Complete on-chain traceability for this donation, from donor to
          patient, secured by <span className="font-semibold">{entry.contract}</span>.
        </p>
      </div>

      {/* OVERVIEW CARD */}
      <motion.div
        className="bg-gradient-to-br from-sky-50 via-white to-emerald-50 border border-slate-200 rounded-2xl shadow-sm p-6 flex flex-col md:flex-row justify-between gap-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="space-y-2">
          <p className="text-xl font-bold text-slate-900">{entry.medicine}</p>
          <p className="text-sm text-slate-600">
            {entry.quantity} units donated from <b>{entry.from}</b> to{" "}
            <b>{entry.to}</b>.
          </p>

          <p className="text-xs text-slate-500 mt-2">
            <span className="font-semibold">Tx Hash:</span>{" "}
            <span className="font-mono">
              {shortenHash(entry.txHash)}
            </span>
            <button
              onClick={() => copyToClipboard(entry.txHash)}
              className="inline-flex items-center justify-center ml-2 p-1 rounded-full hover:bg-slate-100"
              title="Copy full hash"
            >
              <HiClipboardCopy className="w-3 h-3" />
            </button>
          </p>

          <p className="text-xs text-slate-500">
            <span className="font-semibold">Block:</span> #{entry.block} •{" "}
            {formatDateTime(entry.timestamp)}
          </p>

          <p className="inline-flex items-center mt-3 text-[11px] font-medium px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
            VERIFIED • ON-CHAIN • IMMUTABLE
          </p>
        </div>

        {/* Shipment summary on the right */}
        {shipment && (
          <div className="bg-white/80 rounded-2xl border border-slate-200 px-4 py-3 shadow-sm min-w-[240px] self-start">
            <p className="text-xs font-semibold text-slate-500 uppercase mb-1">
              Linked Shipment
            </p>
            <p className="text-sm font-semibold text-slate-800">
              Shipment ID: {shipment.id}
            </p>
            <p className="text-xs text-slate-500 mb-1">{shipment.route}</p>

            <p className="text-xs text-slate-500">
              Temp:{" "}
              <span className="font-semibold">
                {shipment.lastTemperature.toFixed(1)} °C
              </span>{" "}
              • Humidity:{" "}
              <span className="font-semibold">
                {shipment.lastHumidity.toFixed(1)} %
              </span>
            </p>
            <p className="text-[11px] text-slate-400">
              Last update: {formatDateTime(shipment.lastUpdated)}
            </p>

            <div className="flex justify-between items-center mt-3">
              <span
                className={`text-[11px] px-2 py-1 rounded-full ${
                  shipment.status === "Safe"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-amber-100 text-amber-700"
                }`}
              >
                {shipment.status}
              </span>

              <Link
                to={`/shipments/${shipment.id}`}
                className="text-[11px] text-blue-600 hover:underline"
              >
                View shipment →
              </Link>
            </div>
          </div>
        )}
      </motion.div>

      {/* TIMELINE */}
      <motion.div
        className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Smart Contract Transaction Timeline
        </h3>

        <div className="relative pl-4">
          <div className="absolute left-1 top-1 bottom-1 w-px bg-slate-200" />

          <div className="space-y-5">
            {entry.timeline.map((step, index) => (
              <motion.div
                key={index}
                className="relative flex items-start gap-3"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * index }}
              >
                <div className="mt-1">
                  <StatusDot active={index <= entry.timeline.length - 1} />
                </div>

                <div>
                  <p className="text-sm font-medium text-slate-800">
                    {step.status}
                  </p>
                  <p className="text-xs text-slate-500">
                    {formatDateTime(step.time)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}