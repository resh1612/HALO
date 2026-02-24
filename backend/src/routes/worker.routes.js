const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const controller = require("../controllers/worker.controller");

router.get("/status", auth, role("worker"), controller.getStatus);

module.exports = router;