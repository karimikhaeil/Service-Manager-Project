const requestedServiceService = require("../services/requestServiceService");

const getRequestedServicesByBusinessId = async (req, res) => {
  const { businessId } = req.params;

  if (!businessId) {
    return res.status(400).json({ message: "Business ID is required." });
  }

  try {
    const services =
      await requestedServiceService.getRequestedServicesByBusinessId(
        businessId
      );
    res.status(200).json(services);
  } catch (error) {
    console.error("Error fetching requested services:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

const addRequestedService = async (req, res) => {
  const { sender_business_id, receiver_business_id, price, status } = req.body;

  if (!sender_business_id || !receiver_business_id || !price || !status) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    const requestId = await requestedServiceService.addRequestedService(
      sender_business_id,
      receiver_business_id,
      parseFloat(price),
      status
    );
    res
      .status(201)
      .json({ message: "Requested service added successfully!", requestId });
  } catch (error) {
    console.error("Error adding requested service:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

const updateRequestedServiceStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!id || !status) {
    return res
      .status(400)
      .json({ message: "Service ID and status are required." });
  }

  try {
    const updated = await requestedServiceService.updateRequestedServiceStatus(
      id,
      status
    );
    if (updated) {
      res
        .status(200)
        .json({ message: "Requested service status updated successfully!" });
    } else {
      res.status(400).json({
        message: "Cannot update status. Service might already be paid.",
      });
    }
  } catch (error) {
    console.error("Error updating requested service status:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

const markRequestedServiceAsPaid = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "Service ID is required." });
  }

  try {
    const updated = await requestedServiceService.markRequestedServiceAsPaid(
      id
    );
    if (updated) {
      res
        .status(200)
        .json({ message: "Requested service marked as paid successfully!" });
    } else {
      res.status(404).json({ message: "Requested service not found." });
    }
  } catch (error) {
    console.error("Error marking requested service as paid:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

const deleteRequestedService = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "Service ID is required." });
  }

  try {
    const deleted = await requestedServiceService.deleteRequestedService(id);
    if (deleted) {
      res
        .status(200)
        .json({ message: "Requested service deleted successfully!" });
    } else {
      res
        .status(400)
        .json({ message: "Cannot delete a paid requested service." });
    }
  } catch (error) {
    console.error("Error deleting requested service:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

module.exports = {
  getRequestedServicesByBusinessId,
  addRequestedService,
  updateRequestedServiceStatus,
  markRequestedServiceAsPaid,
  deleteRequestedService,
};
