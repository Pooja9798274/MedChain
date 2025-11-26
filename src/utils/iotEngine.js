// src/utils/iotEngine.js

// Status logic used everywhere
export function computeStatus(temperature, humidity) {
  if (temperature > 27 || humidity > 65) return "Critical";
  if (temperature > 25 || humidity > 60) return "Warning";
  return "Safe";
}

function formatTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function formatTimestamp(date = new Date()) {
  return date.toISOString().replace("T", " ").slice(0, 19);
}

// Generate one synthetic reading around a base point
function makeReading(prev = null) {
  const baseTemp = prev?.temperature ?? 24.5;
  const baseHum = prev?.humidity ?? 58;
  const baseVib = prev?.vibration ?? 0.4;

  const temperature = +(baseTemp + (Math.random() * 1.4 - 0.7)).toFixed(1);
  const humidity = +(baseHum + (Math.random() * 3 - 1.5)).toFixed(1);
  const vibration = +Math.max(0, baseVib + (Math.random() * 0.4 - 0.2)).toFixed(2);

  const status = computeStatus(temperature, humidity);
  const now = new Date();

  return {
    time: formatTime(now),
    timestamp: formatTimestamp(now),
    temperature,
    humidity,
    vibration,
    status,
  };
}

// Rolling history for charts & logs
export function generateHistory(length = 25) {
  let reading = makeReading();
  const history = [reading];

  for (let i = 1; i < length; i++) {
    reading = makeReading(reading);
    history.push(reading);
  }
  return history;
}

// Get next live reading based on previous
export function getLiveReading(prev) {
  return makeReading(prev || undefined);
}
