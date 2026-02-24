const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const controller = require("../controllers/manager.controller");

// Manager only
router.get("/workers", auth, role("manager"), controller.getWorkers);
router.get("/workers/:id/history", auth, role("manager"), controller.getWorkerHistory);
router.get("/alerts", auth, role("manager"), controller.getAlerts);

module.exports = router;