// src/pages/ScannerUpload.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { mockAnalyzeMedicine } from "../utils/mockData";

export default function ScannerUpload() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    handleFile(f);
  };

  const analyze = async () => {
    if (!file) return;
    setLoading(true);
    const result = await mockAnalyzeMedicine(file);
    setLoading(false);
    navigate("/scanner/result", { state: { result } });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Medicine Scanner</h2>
        <p className="text-sm text-slate-600">
          Upload a blister strip photo. Our AI reads expiry, batch and checks authenticity.
        </p>
      </div>

      <motion.div
        className="bg-white/90 rounded-2xl border border-dashed border-slate-300 p-8 flex flex-col items-center gap-4 shadow-sm"
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className="text-sm font-medium text-slate-800">
          Drag & drop an image here
        </p>
        <p className="text-xs text-slate-500">
          or choose a file from your device / open camera (mock).
        </p>
        <div className="flex gap-3">
          <label className="px-4 py-2 rounded-full bg-blue-600 text-white text-xs font-medium shadow-md shadow-blue-500/30 cursor-pointer hover:bg-blue-700">
            Upload Image
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files[0])}
            />
          </label>
          <button className="px-4 py-2 rounded-full border border-slate-300 text-xs text-slate-700 hover:border-blue-400 hover:text-blue-600">
            Open Camera (mock)
          </button>
        </div>

        {preview && (
          <img
            src={preview}
            className="mt-4 h-44 w-auto rounded-xl border border-slate-200 object-contain"
          />
        )}

        <button
          onClick={analyze}
          disabled={!file || loading}
          className="mt-4 px-6 py-2.5 rounded-full bg-blue-600 text-white text-xs font-semibold shadow-md hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Analyzing with AI…" : "Analyze Medicine"}
        </button>
      </motion.div>
    </div>
  );
}
