import { mockLedger, mockShipments, categoryImpact, mockInventory } from "../utils/mockData";

export function donateMedicine(item) {
  // 1. Create ledger entry
  const ledgerEntry = {
    id: "LEDGER-" + Math.floor(Math.random() * 99999),
    medicine: item.name,
    batch: item.batch,
    quantity: item.quantity,
    from: "Central Warehouse",
    to: item.destination,
    timestamp: new Date().toISOString(),
    status: "DONATION_INITIATED",
  };
  mockLedger.push(ledgerEntry);

  // 2. Create IoT shipment entry
  const shipment = {
    id: "SHIP-" + Math.floor(Math.random() * 99999),
    medicine: item.name,
    quantity: item.quantity,
    destination: item.destination,
    temperature: 22 + Math.random() * 5,
    humidity: 45 + Math.random() * 10,
    status: "IN_TRANSIT",
    timestamp: new Date().toISOString(),
  };
  mockShipments.push(shipment);

  // 3. Update impact stats (simulate reduction in waste)
  categoryImpact.medicinesSaved += item.quantity;
  categoryImpact.co2Saved += Math.floor(item.quantity * 0.8);

  // 4. Remove from inventory
  const index = mockInventory.findIndex((i) => i.id === item.id);
  if (index !== -1) {
    mockInventory.splice(index, 1);
  }

  return { ledgerEntry, shipment };
}
