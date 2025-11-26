import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import DashboardLayout from "./layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";
import Forecasting from "./pages/Forecasting";


import Impact from "./pages/Impact";
import ScannerUpload from "./pages/ScannerUpload";
import ScannerResult from "./pages/ScannerResult";
import Shipments from "./pages/Shipments";
import ShipmentDetails from "./pages/ShipmentDetails";

import LedgerDetails from "./pages/LedgerDetails";
import LedgerList from "./pages/LedgerList";
import Login from "./pages/Login";






function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login/>} />


        {/* App / Dashboard */}
        <Route element={<DashboardLayout/>}>
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/scanner/upload" element={<ScannerUpload/>} />
          <Route path="/scanner/result" element={<ScannerResult />} />
          <Route path="/inventory" element={<Inventory/>} />
          <Route path="/forecasting" element={<Forecasting />} />
        
          <Route path="/shipments" element={<Shipments/>} />
          <Route path="/shipments/:id" element={<ShipmentDetails/>} />
          <Route path="/impact" element={<Impact/>} />
          <Route path="/ledger" element={<LedgerList />} />
<Route path="/ledger/:id" element={<LedgerDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
