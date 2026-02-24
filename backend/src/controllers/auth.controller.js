const jwt = require("jsonwebtoken");
const { secret, expiresIn } = require("../config/jwt");

exports.login = (req, res) => {
  const { id, role } = req.body;

  const token = jwt.sign({ id, role }, secret, { expiresIn });
  res.json({ token });
};