const pool = require("../config/db");
const riskEngine = require("../services/riskEngine.service");
const alertService = require("../services/alert.service");

exports.uploadData = async (req, res) => {
  try {
    const {
      workerId,
      temperature,
      heartRate,
      humidity,
      ambientTemp,
      activityLevel
    } = req.body;

    if (!workerId || !temperature || !heartRate) {
      return res.status(400).json({ message: "Missing required data" });
    }

    const risk = riskEngine.calculate({
      temperature,
      heartRate,
      ambientTemp,
      activityLevel
    });

    // Store health log
    await pool.query(
      `INSERT INTO health_logs
       (worker_id, temperature, heart_rate, humidity, ambient_temp, activity_level, risk_level)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [
        workerId,
        temperature,
        heartRate,
        humidity,
        ambientTemp,
        activityLevel,
        risk
      ]
    );

    let alert = null;

    // 🔥 TRIGGER ALERT
    if (risk === "CRITICAL") {
      alert = await alertService.createAlert({ workerId, risk });
    }

    res.json({
      workerId,
      risk,
      alertTriggered: !!alert,
      alert,
      receivedAt: new Date().toISOString()
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};