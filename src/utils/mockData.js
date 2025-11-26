// src/utils/mockData.js
// src/utils/mockData.js
export const mockHash = "0x5F3D...7AB9C";

export const mockAnalyzeMedicine = async (file) => {
  await new Promise((res) => setTimeout(res, 600));
  return {
    name: "Paracetamol 500mg",
    batch: "AB123",
    expiry: "2026-03-01",
    authenticityScore: 0.93,
  };
};







// --- AI Forecast (mock "AI" brain) ---



// export const mockTimeline = [
//   {
//     label: "Donated",
//     description: "Donation created by donor hospital.",
//     time: "10:30 AM",
//   },
//   {
//     label: "Verified by AI",
//     description: "Authenticity and expiry validated.",
//     time: "10:35 AM",
//   },
//   {
//     label: "Packed",
//     description: "Cold chain packaging prepared.",
//     time: "11:00 AM",
//   },
//   {
//     label: "Shipped",
//     description: "Shipment left origin facility.",
//     time: "01:15 PM",
//   },
//   {
//     label: "Delivered",
//     description: "Expected at target clinic.",
//     time: "Pending",
//   },
// ];

export const generateRandomIoT = (id) => {
  const temp = 22 + Math.random() * 5;
  const humidity = 50 + Math.random() * 10;
  let status = "safe";
  if (temp > 28 || humidity > 65) status = "critical";
  else if (temp > 26 || humidity > 60) status = "warning";
  return {
    id,
    temperature: temp,
    humidity,
    status,
    timestamp: new Date().toISOString(),
  };
};

export const impactData = {
  co2Saved: 128,
  unitsSaved: 432,
  wasteAvoided: 3.4,
};


export const mockTimeline = [
  {
    label: "Donated",
    description: "Medicine donated by donor",
    time: "2024-01-12 10:30 AM",
  },
  {
    label: "Verified",
    description: "AI verified authenticity",
    time: "2024-01-12 10:32 AM",
  },
  {
    label: "Packed",
    description: "Packed at collection center",
    time: "2024-01-12 11:00 AM",
  },
  {
    label: "Shipped",
    description: "Courier picked up package",
    time: "2024-01-12 12:45 PM",
  },
  {
    label: "Delivered",
    description: "Reached beneficiary location",
    time: "2024-01-13 09:10 AM",
  },
];


export const mockInventory = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    batch: "AB123",
    expiry: "2026-03-01",
    quantity: 50,
    risk: "high",
    destination: "Mumbai",
  },
  {
    id: 2,
    name: "Amoxicillin 250mg",
    batch: "CD456",
    expiry: "2025-11-15",
    quantity: 30,
    risk: "medium",
    destination: "Delhi",
  },
  {
    id: 3,
    name: "Insulin Glargine",
    batch: "EF789",
    expiry: "2027-06-20",
    quantity: 20,
    risk: "low",
    destination: "Rural Clinic A",
  },
  {
    id: 4,
    name: "Ibuprofen 400mg",
    batch: "GH234",
    expiry: "2025-02-10",
    quantity: 40,
    risk: "high",
    destination: "Kolkata",
  },
  {
    id: 5,
    name: "ORS Hydration Salts",
    batch: "IJ678",
    expiry: "2028-01-05",
    quantity: 60,
    risk: "low",
    destination: "Anganwadi Center",
  },
  {
    id: 6,
    name: "Azithromycin 500mg",
    batch: "KL901",
    expiry: "2025-09-12",
    quantity: 25,
    risk: "medium",
    destination: "Chennai",
  },
  {
    id: 7,
    name: "Vitamin D3 Drops",
    batch: "MN556",
    expiry: "2027-03-18",
    quantity: 80,
    risk: "low",
    destination: "Health Camp B",
  },
  {
    id: 8,
    name: "Metformin 850mg",
    batch: "OP332",
    expiry: "2025-04-22",
    quantity: 45,
    risk: "medium",
    destination: "Pune",
  },
  {
    id: 9,
    name: "Cough Syrup (Dextromethorphan)",
    batch: "QR788",
    expiry: "2026-08-30",
    quantity: 35,
    risk: "low",
    destination: "Community Clinic C",
  },
  {
    id: 10,
    name: "Cefixime 200mg",
    batch: "ST112",
    expiry: "2025-01-14",
    quantity: 15,
    risk: "high",
    destination: "Lucknow",
  },
  {
    id: 11,
    name: "Iron Folic Acid Tablets",
    batch: "UV990",
    expiry: "2027-11-05",
    quantity: 70,
    risk: "low",
    destination: "Women's Health Camp",
  },
  {
    id: 12,
    name: "Omeprazole 20mg",
    batch: "WX554",
    expiry: "2025-06-17",
    quantity: 32,
    risk: "medium",
    destination: "Nagpur",
  },
  {
    id: 13,
    name: "Diclofenac Gel",
    batch: "YZ221",
    expiry: "2026-09-09",
    quantity: 27,
    risk: "low",
    destination: "Physiotherapy Center",
  },
  {
    id: 14,
    name: "Hydroxychloroquine 200mg",
    batch: "JH445",
    expiry: "2025-03-25",
    quantity: 18,
    risk: "high",
    destination: "District Hospital",
  },
  {
    id: 15,
    name: "ORS Lemon Flavour",
    batch: "LK009",
    expiry: "2028-05-02",
    quantity: 90,
    risk: "low",
    destination: "School Health Program",
  },
];

export const co2Trend = [
  { month: "Jan", value: 10 },
  { month: "Feb", value: 18 },
  { month: "Mar", value: 25 },
  { month: "Apr", value: 42 },
  { month: "May", value: 55 },
];

export const categoryImpact = [
  { name: "Tablets", value: 40 },
  { name: "Syrups", value: 25 },
  { name: "Injections", value: 20 },
  { name: "Others", value: 15 },
];


// ------------------------------------------------------
//  SHIPMENTS (Cold chain simulation)
// ------------------------------------------------------



// ...your other mock data (inventory, impact, etc.) above

export let mockLedger = [
  {
    id: "LED001",
    type: "DONATION",
    medicine: "Ibuprofen 400mg",
    quantity: 40,
    from: "Donor Hospital A",
    to: "Kolkata Relief Camp",
    txHash: "0xabc123ff98aa1189de45a0f9c1b9f90a12f9d01",
    block: 1283912,
    timestamp: "2025-11-20T14:21:00Z",
    status: "CONFIRMED",
    shipmentId: "SHIP001",
    contract: "SmartContract.MediLedger",
    timeline: [
      { status: "Donation Initiated", time: "2025-11-20T14:20:10Z" },
      { status: "Smart Contract Validation", time: "2025-11-20T14:20:25Z" },
      { status: "Ledger Block Minted", time: "2025-11-20T14:20:40Z" },
      { status: "Shipment Generated", time: "2025-11-20T14:20:55Z" },
      { status: "In Transit", time: "2025-11-20T14:21:10Z" },
      { status: "Delivered Successfully", time: "2025-11-20T18:45:00Z" }
    ]
  },
  {
    id: "LED002",
    type: "DONATION",
    medicine: "Azithromycin 500mg",
    quantity: 25,
    from: "City Pharmacy B",
    to: "Chennai Free Clinic",
    txHash: "0x5f3d9912cd007aa98b112034fedc8912aa7b9ab3",
    block: 1284010,
    timestamp: "2025-11-22T10:45:00Z",
    status: "CONFIRMED",
    shipmentId: "SHIP002",
    contract: "SmartContract.MediLedger",
    timeline: [
      { status: "Donation Initiated", time: "2025-11-22T10:44:05Z" },
      { status: "Smart Contract Validation", time: "2025-11-22T10:44:18Z" },
      { status: "Ledger Block Minted", time: "2025-11-22T10:44:40Z" },
      { status: "Shipment Generated", time: "2025-11-22T10:44:55Z" },
      { status: "In Transit", time: "2025-11-22T10:45:15Z" },
      { status: "Delivered Successfully", time: "2025-11-22T16:30:00Z" }
    ]
  }
];

// Simple shipment mock to show last sensor reading etc.
// src/utils/mockData.js
export const mockShipments = [
  {
    id: "SHIP-001",
    medicine: "Insulin Vials",
    route: "Mumbai → Delhi",
    lastTemperature: 24.8,
    lastHumidity: 58.1,
    vibration: 0.42,
    status: "Safe",
  },
  {
    id: "SHIP-002",
    medicine: "Amoxicillin 500mg",
    route: "Chennai → Hyderabad",
    lastTemperature: 26.2,
    lastHumidity: 61.4,
    vibration: 0.67,
    status: "Warning",
  },
  {
    id: "SHIP-003",
    medicine: "Salbutamol Inhalers",
    route: "Pune → Bangalore",
    lastTemperature: 27.9,
    lastHumidity: 66.3,
    vibration: 1.12,
    status: "Critical",
  },
];

export const mockForecast = () => ({
  recommendedCity: "Mumbai",
  demandScore: 92,
  aiInsight:
    "High surge expected in Mumbai due to festive season, supply delays from northern hubs and a spike in respiratory cases.",
  hotspots: ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Kolkata"],
  demandTimeSeries: [
    { label: "Today", demand: 54, supply: 31 },
    { label: "Day 2", demand: 63, supply: 40 },
    { label: "Day 3", demand: 71, supply: 45 },
    { label: "Day 4", demand: 69, supply: 48 },
    { label: "Day 5", demand: 80, supply: 52 },
   
  ],
  categoryDemand: [
    { category: "Antibiotics", score: 82 },
    { category: "Insulin & Diabetes", score: 91 },
    { category: "Cardiac", score: 76 },
   
   
    { category: "Oncology Supportive", score: 73 },
  ],
  alerts: [
    {
      id: 1,
      city: "Delhi",
      level: "high",
      eta: "3 days",
      message: "Critical stock-out risk for broad-spectrum antibiotics.",
    },
    {
      id: 2,
      city: "Hyderabad",
      level: "medium",
      eta: "7 days",
      message: "Rising insulin demand with limited confirmed inbound stock.",
    },
    {
      id: 3,
      city: "Bangalore",
      level: "low",
      eta: "10 days",
      message: "Mild surge in paediatric syrups; current stock covers demand.",
    },
  ],
  distributionPlan: [
    {
      id: 1,
      medicine: "Amoxicillin 500mg",
      units: 120,
      from: "Chennai Central Store",
      to: "Delhi Civil Hospital",
      reason:
        "High infection load with limited broad-spectrum coverage in Delhi.",
    },
    {
      id: 2,
      medicine: "Human Insulin",
      units: 90,
      from: "Mumbai Metro Depot",
      to: "Hyderabad General Hospital",
      reason:
        "Persistent demand spike and long lead time for next confirmed batch.",
    },
    {
      id: 3,
      medicine: "Salbutamol Inhaler",
      units: 150,
      from: "Pune Regional Hub",
      to: "Bangalore City Clinics",
      reason:
        "Forecasted increase in respiratory cases and near-expiry stock in Pune.",
    },
  ],
});


// ...rest of your mock exports (impactData, etc.) below
