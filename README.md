# MotorDesk — Vehicle Management Web Application

A responsive vehicle management dashboard built for the **MT1 Full Stack Development Lab Examination**. It demonstrates Node.js `http`, `fs`, routing, static file serving, and Express.js REST API CRUD operations.

## Features

- Clean, responsive dashboard with vehicle count, total fleet value and vehicle categories.
- Search vehicle records by name, registration number or type.
- Add, edit and delete vehicles from the dashboard.
- Native Node.js HTTP server on port **3000**.
- Express REST API on port **4000**.
- In-memory JavaScript arrays; **no database required**.
- JSON validation and appropriate HTTP status codes.

## Tech stack

Node.js · JavaScript ES Modules · HTTP · FS · Express.js · HTML · CSS

## Project structure

```text
MT1-LABEXAM/
├── public/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   └── info.html
├── screenshots/
│   └── README.md
├── .gitignore
├── package.json
├── httpServer.js
├── expressApp.js
└── README.md
```

## Setup

**Prerequisite:** Install Node.js (LTS).

1. Open this folder in VS Code.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Open two terminals.

   **Terminal 1 — HTTP server and dashboard:**

   ```bash
   npm run start:http
   ```

   **Terminal 2 — Express REST API:**

   ```bash
   npm run start:api
   ```

4. Open **http://localhost:3000** in your browser.

> Both servers must be running for the dashboard to load and manage records.

## Part A — Native HTTP server (port 3000)

| Method | Route | Purpose |
|---|---|---|
| GET | `/` | Dashboard welcome page |
| GET | `/vehicles` | Vehicle records as JSON |
| GET | `/about` | Application information |
| GET | `/info` | Reads and serves `public/info.html` using `fs.readFile()` |
| POST | `/add-vehicle` | Adds a vehicle to the HTTP server's array |

Example POST body for `/add-vehicle`:

```json
{
  "id": 4,
  "vehicleName": "Maruti Swift",
  "vehicleNumber": "DL8CAF5030",
  "type": "Hatchback",
  "price": 750000
}
```

## Part B — Express REST API (port 4000)

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/vehicles` | Retrieve all vehicles |
| GET | `/vehicles/:id` | Retrieve one vehicle |
| POST | `/vehicles` | Add a vehicle |
| PUT | `/vehicles/:id` | Update a vehicle |
| DELETE | `/vehicles/:id` | Delete a vehicle |

Example POST/PUT JSON body:

```json
{
  "vehicleName": "Maruti Swift",
  "vehicleNumber": "DL8CAF5030",
  "type": "Hatchback",
  "price": 750000
}
```

The API assigns the next available ID when it is omitted. For an explicit ID, provide a unique positive integer.

### Response codes

- `200` — Successful GET, PUT or DELETE.
- `201` — Vehicle created.
- `400` — Invalid JSON, missing fields or invalid price.
- `404` — Unknown route or vehicle ID.
- `500` — Server-side file or application error.

## Testing with Postman

Base URL: `http://localhost:4000`

1. `GET /vehicles`
2. `GET /vehicles/1`
3. `POST /vehicles` — Body → raw → JSON
4. `PUT /vehicles/1` — Body → raw → JSON
5. `DELETE /vehicles/1`

For the HTTP/FS part, visit `http://localhost:3000/info` and `http://localhost:3000/vehicles`.

## GitHub submission

Create a GitHub repository named **MT1-LABEXAM**. From this project folder:

```bash
git init
git add .
git commit -m "Initial commit: vehicle management project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/MT1-LABEXAM.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Add screenshots to the `screenshots/` folder before your final push.

## Important notes

- The HTTP server and Express API each have their own in-memory vehicle array. Their records are independent.
- Data is temporary and resets when the relevant server restarts.
- The browser dashboard uses the Express API on port 4000.
