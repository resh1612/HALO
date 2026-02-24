const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const workerRoutes = require("./routes/worker.routes");
const managerRoutes = require("./routes/manager.routes");
const deviceRoutes = require("./routes/device.routes");
const alertRoutes = require("./routes/alert.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("HALO Backend is running");
});

app.use("/api/auth", authRoutes);
app.use("/api/worker", workerRoutes);
app.use("/api/manager", managerRoutes);
app.use("/api/device", deviceRoutes);
app.use("/api/alerts", alertRoutes);

module.exports = app;