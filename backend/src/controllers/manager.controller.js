const pool = require("../config/db");

// Get latest status of all workers
exports.getWorkers = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT DISTINCT ON (worker_id)
        worker_id,
        temperature,
        heart_rate,
        ambient_temp,
        activity_level,
        risk_level,
        created_at
      FROM health_logs
      ORDER BY worker_id, created_at DESC
    `);

    res.json(result.rows);
  } catch (err) {
    console.error("GET WORKERS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};
// Get full history of one worker
exports.getWorkerHistory = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT *
       FROM health_logs
       WHERE worker_id = $1
       ORDER BY created_at DESC`,
      [id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("GET WORKER HISTORY ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};
// Get all alerts
exports.getAlerts = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT *
       FROM alerts
       ORDER BY created_at DESC`
    );

    res.json(result.rows);
  } catch (err) {
    console.error("GET ALERTS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};