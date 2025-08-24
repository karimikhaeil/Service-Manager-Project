const serviceService = require("../services/serviceService");

const getServicesByBusinessId = async (req, res) => {
  const { businessId } = req.params;

  if (!businessId) {
    return res.status(400).json({ message: "Business ID is required." });
  }

  try {
    const services = await serviceService.getServicesByBusinessId(businessId);
    res.status(200).json(services);
  } catch (error) {
    console.error("Error fetching services:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};
const getServicesByName = async (req, res) => {
  const { service_name } = req.params;

  if (!service_name) {
    return res.status(400).json({ message: "Service name is required." });
  }

  try {
    const services = await serviceService.getServicesByName(service_name);
    res.status(200).json(services);
  } catch (error) {
    console.error("Error fetching services by name:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

const addService = async (req, res) => {
  const { service_name, service_price, business_id } = req.body;

  console.log("Received data:", { service_name, service_price, business_id });

  if (!service_name || !service_price || !business_id) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    const serviceId = await serviceService.addService(
      service_name,
      parseFloat(service_price),
      business_id
    );
    res.status(201).json({ message: "Service added successfully!", serviceId });
  } catch (error) {
    console.error("Error adding service:", error.message, error.stack);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

const updateService = async (req, res) => {
  const { id } = req.params;
  const { service_name, service_price } = req.body;

  if (!id || !service_name || !service_price) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    const updated = await serviceService.updateService(
      id,
      service_name,
      parseFloat(service_price)
    );
    if (updated) {
      res.status(200).json({ message: "Service updated successfully!" });
    } else {
      res.status(404).json({ message: "Service not found." });
    }
  } catch (error) {
    console.error("Error updating service:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

const deleteService = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "Service ID is required." });
  }

  try {
    const deleted = await serviceService.deleteService(id);
    if (deleted) {
      res.status(200).json({ message: "Service deleted successfully!" });
    } else {
      res.status(404).json({ message: "Service not found." });
    }
  } catch (error) {
    console.error("Error deleting service:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

module.exports = {
  getServicesByBusinessId,
  addService,
  updateService,
  deleteService,
  getServicesByName,
};
