const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const controller = require("../controllers/worker.controller");

/* Get all workers (used by frontend dashboard) */
router.get("/", controller.getWorkers);

/* Worker status */
router.get("/status", auth, role("worker"), controller.getStatus);

module.exports = router;