
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mockInventory, mockLedger, mockShipments } from "../utils/mockData";
import { donateMedicine } from "../utils/donateEngine";

export default function Inventory() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    setItems([...mockInventory]);
  }, []);

  const filteredItems =
    filter === "all" ? items : items.filter((i) => i.risk === filter);

  const handleDonate = (item) => {
    setSelected(item);
    setShowModal(true);
  };

  const confirmDonation = () => {
    donateMedicine(selected);

    // refresh UI
    setItems([...mockInventory]);
    setShowModal(false);

    // success toast
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);

    window.scrollTo(0, 0);
  };

  return (
    <>
      <div className="space-y-8">

        {/* HEADER */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Inventory</h2>
        </div>

        {/* 🔥 FILTER BUTTONS */}
        <div className="flex gap-2">
          {["all", "high", "medium", "low"].map((r) => (
            <button
              key={r}
              onClick={() => setFilter(r)}
              className={`px-4 py-1.5 text-xs font-medium rounded-full border transition
              ${
                filter === r
                  ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                  : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50"
              }`}
            >
              {r === "all" ? "All" : r.toUpperCase()}
            </button>
          ))}
        </div>

        {/* TABLE */}
        <motion.div
          className="bg-white rounded-2xl shadow-md overflow-x-auto border border-slate-200"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Batch</th>
                <th className="px-4 py-3">Expiry</th>
                <th className="px-4 py-3">Qty</th>
                <th className="px-4 py-3">Risk</th>
                <th className="px-4 py-3">Destination</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredItems.map((item) => (
                <tr key={item.id} className="border-t hover:bg-slate-50/50">
                  <td className="px-4 py-3">{item.name}</td>
                  <td className="px-4 py-3">{item.batch}</td>
                  <td className="px-4 py-3">{item.expiry}</td>
                  <td className="px-4 py-3">{item.quantity}</td>

                  <td className="px-4 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold
                    ${
                      item.risk === "high"
                        ? "bg-red-100 text-red-700"
                        : item.risk === "medium"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-emerald-100 text-emerald-700"
                    }`}
                    >
                      {item.risk.toUpperCase()}
                    </span>
                  </td>

                  <td className="px-4 py-3">{item.destination}</td>

                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleDonate(item)}
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 transition text-white rounded-full text-xs"
                    >
                      Donate
                    </button>
                  </td>
                </tr>
              ))}

              {filteredItems.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-6 text-center text-slate-500 text-sm"
                  >
                    No items found in {filter.toUpperCase()} risk category.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </motion.div>
      </div>

      {/* DONATE MODAL */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white p-6 rounded-xl shadow-xl w-96 space-y-4"
            >
              <h3 className="text-lg font-bold">
                Confirm Donation to {selected?.destination}
              </h3>
              <p>
                Donate <b>{selected?.quantity}</b> units of{" "}
                <b>{selected?.name}</b>?
              </p>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  className="px-4 py-2 rounded-full bg-slate-200"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="px-4 py-2 rounded-full bg-green-600 text-white"
                  onClick={confirmDonation}
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SUCCESS TOAST */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            className="fixed top-6 right-6 bg-green-600 text-white px-5 py-2 rounded-full shadow-lg"
          >
            Donation successful!
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
