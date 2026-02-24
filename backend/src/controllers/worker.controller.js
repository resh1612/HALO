exports.getStatus = (req, res) => {
  res.json({
    workerId: req.user.id,
    risk: "SAFE",
    message: "Worker is stable",
  });
};