const router = require("express").Router();
const controller = require("../controllers/device.controller");

router.post("/data", controller.uploadData);

module.exports = router;