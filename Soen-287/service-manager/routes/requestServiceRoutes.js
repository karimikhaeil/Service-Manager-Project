const express = require("express");
const requestServiceController = require("../controllers/requestServiceController");

const router = express.Router();

router.get(
  "/:businessId",
  requestServiceController.getRequestedServicesByBusinessId
);
router.post("/addRequest", requestServiceController.addRequestedService);
router.put(
  "/:id/status",
  requestServiceController.updateRequestedServiceStatus
);
router.put("/:id/pay", requestServiceController.markRequestedServiceAsPaid);
router.delete("/:id", requestServiceController.deleteRequestedService);

module.exports = router;
