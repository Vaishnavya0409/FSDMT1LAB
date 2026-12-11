import express from "express";

const app = express();
const PORT = 4000;

app.use(express.json());
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

let vehicles = [
  { id: 1, vehicleName: "Hyundai Creta", vehicleNumber: "HR26AB1234", type: "SUV", price: 1500000 },
  { id: 2, vehicleName: "Honda City", vehicleNumber: "DL8CAF2451", type: "Sedan", price: 1250000 },
  { id: 3, vehicleName: "Maruti Swift", vehicleNumber: "UP14DK9087", type: "Hatchback", price: 750000 }
];

const validateVehicle = (data) => {
  const required = ["vehicleName", "vehicleNumber", "type", "price"];
  return data && required.every(field => data[field] !== undefined && data[field] !== "") &&
    typeof data.price === "number" && Number.isFinite(data.price) && data.price > 0;
};

app.get("/", (req, res) => {
  res.json({ message: "Vehicle Management REST API", endpoints: ["/vehicles", "/vehicles/:id"] });
});

app.get("/vehicles", (req, res) => {
  res.status(200).json({ count: vehicles.length, vehicles });
});

app.get("/vehicles/:id", (req, res) => {
  const vehicle = vehicles.find(item => item.id === Number(req.params.id));
  if (!vehicle) return res.status(404).json({ error: "Vehicle not found." });
  res.status(200).json(vehicle);
});

app.post("/vehicles", (req, res) => {
  if (!validateVehicle(req.body)) {
    return res.status(400).json({ error: "vehicleName, vehicleNumber, type and a positive numeric price are required." });
  }
  const id = req.body.id === undefined ? Math.max(0, ...vehicles.map(v => v.id)) + 1 : Number(req.body.id);
  if (!Number.isInteger(id) || id < 1 || vehicles.some(v => v.id === id)) {
    return res.status(400).json({ error: "Please provide a unique positive integer ID, or omit the ID for automatic assignment." });
  }
  const vehicle = { id, vehicleName: req.body.vehicleName, vehicleNumber: req.body.vehicleNumber, type: req.body.type, price: req.body.price };
  vehicles.push(vehicle);
  res.status(201).json({ message: "Vehicle added successfully", vehicle });
});

app.put("/vehicles/:id", (req, res) => {
  const index = vehicles.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Vehicle not found." });
  if (!validateVehicle(req.body)) {
    return res.status(400).json({ error: "vehicleName, vehicleNumber, type and a positive numeric price are required." });
  }
  vehicles[index] = { id: vehicles[index].id, vehicleName: req.body.vehicleName, vehicleNumber: req.body.vehicleNumber, type: req.body.type, price: req.body.price };
  res.status(200).json({ message: "Vehicle updated successfully", vehicle: vehicles[index] });
});

app.delete("/vehicles/:id", (req, res) => {
  const index = vehicles.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Vehicle not found." });
  const [deleted] = vehicles.splice(index, 1);
  res.status(200).json({ message: "Vehicle deleted successfully", vehicle: deleted });
});

app.use((req, res) => res.status(404).json({ error: "API route not found." }));
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({ error: "Invalid JSON request body." });
  }
  res.status(500).json({ error: "Internal server error." });
});

app.listen(PORT, () => console.log(`Express Server running at http://localhost:${PORT}`));
