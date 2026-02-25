exports.getWorkers = (req, res) => {
  res.json([
    { id: 1, name: "Ravi", status: "active" },
    { id: 2, name: "Arun", status: "inactive" },
    { id: 3, name: "Kumar", status: "active" }
  ]);
};

exports.getStatus = (req, res) => {
  res.json({
    workerId: req.user.id,
    risk: "SAFE",
    message: "Worker is stable",
  });
};