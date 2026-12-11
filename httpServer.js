import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 3000;

const vehicles = [
  { id: 1, vehicleName: "Hyundai Creta", vehicleNumber: "HR26AB1234", type: "SUV", price: 1500000 },
  { id: 2, vehicleName: "Honda City", vehicleNumber: "DL8CAF2451", type: "Sedan", price: 1250000 },
  { id: 3, vehicleName: "Maruti Swift", vehicleNumber: "UP14DK9087", type: "Hatchback", price: 750000 }
];

const server = http.createServer((req, res) => {
  const { method, url } = req;
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (method === "GET" && url === "/") {
    const filePath = path.join(__dirname, "public", "index.html");
    return fs.readFile(filePath, "utf8", (error, content) => {
      if (error) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Unable to load the welcome page.");
      }
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(content);
    });
  }

  if (method === "GET" && url === "/vehicles") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify({ count: vehicles.length, vehicles }, null, 2));
  }

  if (method === "GET" && url === "/about") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return res.end("<h1>About Vehicle Management</h1><p>A Node.js lab project demonstrating HTTP routing, the FS module and vehicle records stored in a JavaScript array.</p>");
  }

  if (method === "GET" && url === "/info") {
    const filePath = path.join(__dirname, "public", "info.html");
    return fs.readFile(filePath, "utf8", (error, content) => {
      if (error) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Server error: could not read public/info.html.");
      }
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(content);
    });
  }

  if (method === "POST" && url === "/add-vehicle") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      try {
        const vehicle = JSON.parse(body);
        const required = ["id", "vehicleName", "vehicleNumber", "type", "price"];
        if (required.some(key => vehicle[key] === undefined || vehicle[key] === "") ||
            typeof vehicle.price !== "number" || vehicle.price <= 0) {
          res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
          return res.end(JSON.stringify({ error: "All required fields must be valid; price must be a positive number." }));
        }
        vehicles.push(vehicle);
        res.writeHead(201, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ message: "Vehicle added successfully", vehicle }));
      } catch {
        res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ error: "Invalid JSON request body." }));
      }
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: "Route not found." }));
});

server.listen(PORT, () => {
  console.log(`HTTP Server running at http://localhost:${PORT}`);
});
