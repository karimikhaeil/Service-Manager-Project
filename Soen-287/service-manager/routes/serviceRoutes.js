const express = require("express");
const serviceController = require("../controllers/serviceController");

const router = express.Router();

router.get("/:businessId", serviceController.getServicesByBusinessId);
router.post("/addService", serviceController.addService);
router.put("/:id", serviceController.updateService);
router.delete("/:id", serviceController.deleteService);
router.get("/by-name/:service_name", serviceController.getServicesByName);

module.exports = router;
