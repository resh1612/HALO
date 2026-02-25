require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const workerRoutes = require("./routes/worker.routes");
const managerRoutes = require("./routes/manager.routes");
const deviceRoutes = require("./routes/device.routes");
const alertRoutes = require("./routes/alert.routes");

const app = express();

/* Middlewares */
app.use(cors());
app.use(express.json());

/* Health Check */
app.get("/", (req, res) => {
  res.send("HALO Backend is running");
});

/* Routes */
app.use("/api/auth", authRoutes);     // POST /api/auth/login
app.use("/api/workers", workerRoutes); // GET /api/workers
app.use("/api/manager", managerRoutes);
app.use("/api/device", deviceRoutes);
app.use("/api/alerts", alertRoutes);

module.exports = app;