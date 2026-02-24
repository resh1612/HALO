const pool = require("../config/db");

exports.createAlert = async ({ workerId, risk }) => {
  const message =
    risk === "CRITICAL"
      ? "🚨 Critical heat risk detected. Immediate action required."
      : "⚠️ Warning heat risk detected.";

  await pool.query(
    `INSERT INTO alerts (worker_id, risk_level, message)
     VALUES ($1, $2, $3)`,
    [workerId, risk, message]
  );

  // For demo purposes
  console.log("ALERT:", {
    workerId,
    risk,
    message
  });

  return { workerId, risk, message };
};