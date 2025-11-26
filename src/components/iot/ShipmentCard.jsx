// components/iot/ShipmentCard.jsx
// components/iot/ShipmentCard.jsx
import { Link } from "react-router-dom";

export default function ShipmentCard({ shipment, onSpike }) {
  return (
    <div className="bg-white rounded-2xl shadow border p-6 space-y-4">
      <p className="text-xs text-slate-500">Shipment ID</p>
      <p className="text-xl font-bold">{shipment.id}</p>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">Temperature</p>
          <p className="text-lg font-semibold">{shipment.temperature} °C</p>
        </div>

        <div>
          <p className="text-sm text-slate-500">Humidity</p>
          <p className="text-lg font-semibold">{shipment.humidity} %</p>
        </div>
      </div>

      <button
        onClick={() => onSpike(shipment.id)}
        className="px-4 py-2 rounded-full bg-red-50 text-red-600 text-sm"
      >
        Simulate Spike
      </button>

      <Link
        to={`/shipments/${shipment.id}`}
        className="text-blue-600 text-sm font-medium"
      >
        View details
      </Link>
    </div>
  );
}
