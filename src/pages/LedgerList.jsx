// src/pages/Ledger.jsx
import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { mockLedger } from "../utils/mockData";
import { shortenHash, formatDateTime, copyToClipboard } from "../utils/blockchainUtils";
import { HiClipboardCopy } from "react-icons/hi";

function groupByDate(entries) {
  const now = new Date();
  const todayLabel = "Today";
  const weekLabel = "This Week";
  const olderLabel = "Older";

  const groups = {
    [todayLabel]: [],
    [weekLabel]: [],
    [olderLabel]: []
  };

  entries.forEach((e) => {
    const d = new Date(e.timestamp);
    const diffMs = now - d;
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    if (diffDays < 1) {
      groups[todayLabel].push(e);
    } else if (diffDays < 7) {
      groups[weekLabel].push(e);
    } else {
      groups[olderLabel].push(e);
    }
  });

  return groups;
}

function StatusChip({ status }) {
  let bg = "bg-emerald-100 text-emerald-700";
  let label = "CONFIRMED";

  if (status === "PENDING") {
    bg = "bg-amber-100 text-amber-700";
    label = "PENDING";
  } else if (status === "FAILED") {
    bg = "bg-red-100 text-red-700";
    label = "FAILED";
  }

  return (
    <span className={`px-3 py-1 rounded-full text-[11px] font-semibold ${bg}`}>
      {label}
    </span>
  );
}

export default function Ledger() {
  const donations = useMemo(
    () => mockLedger.filter((l) => l.type === "DONATION"),
    []
  );

  const grouped = groupByDate(donations);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">Medicine Ledger</h2>
        <p className="text-slate-600 text-sm max-w-2xl">
          Immutable, transparent record of every donated medicine unit, secured
          via simulated smart contracts on the MediLedger chain.
        </p>
      </div>

      {["Today", "This Week", "Older"].map((label) => {
        const list = grouped[label];
        if (!list || list.length === 0) return null;

        return (
          <section key={label} className="space-y-4">
            <h3 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              {label}
            </h3>

            <div className="space-y-4">
              {list.map((entry) => (
                <motion.div
                  key={entry.id}
                  className="bg-white/90 border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow backdrop-blur-sm p-5"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-start justify-between gap-4">
                    {/* Left section */}
                    <div>
                      <p className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                        {entry.medicine}
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-100">
                          {entry.contract}
                        </span>
                      </p>

                      <p className="text-xs text-slate-500 mt-1">
                        {entry.quantity} units{" "}
                        <span className="text-slate-400">from</span>{" "}
                        <b>{entry.from}</b>{" "}
                        <span className="text-slate-400">to</span>{" "}
                        <b>{entry.to}</b>
                      </p>

                      <p className="text-[11px] font-mono text-slate-500 mt-2 flex items-center gap-2">
                        Tx: {shortenHash(entry.txHash)}
                        <button
                          onClick={() => copyToClipboard(entry.txHash)}
                          className="p-1 rounded-full hover:bg-slate-100"
                          title="Copy transaction hash"
                        >
                          <HiClipboardCopy className="w-3 h-3" />
                        </button>
                      </p>

                      <p className="text-[11px] text-slate-400">
                        Block #{entry.block} • {formatDateTime(entry.timestamp)}
                      </p>
                    </div>

                    {/* Right section */}
                    <div className="flex flex-col items-end gap-2">
                      <StatusChip status={entry.status} />
                      <span className="text-[11px] text-emerald-600 font-medium bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full">
                        Verification passed
                      </span>

                      <Link
                        to={`/ledger/${entry.id}`}
                        className="mt-2 px-4 py-2 rounded-full bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
                      >
                        View Details →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}