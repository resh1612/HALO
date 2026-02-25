const router = require("express").Router();

router.post("/login", (req, res) => {
  res.json({ token: "test_token" });
});

module.exports = router;