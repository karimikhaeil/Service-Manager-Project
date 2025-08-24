const db = require("../models/db");

const getServicesByBusinessId = async (businessId) => {
  const query = "SELECT * FROM Services WHERE business_id = ?";
  const [results] = await db.execute(query, [businessId]);
  return results;
};
const addService = async (service_name, service_price, business_id) => {
  try {
    console.log("Executing query with:", {
      service_name,
      service_price,
      business_id,
    });

    const query =
      "INSERT INTO Services (service_name, service_price, business_id) VALUES (?, ?, ?)";
    const [result] = await db.execute(query, [
      service_name,
      service_price,
      business_id,
    ]);

    console.log("Query executed successfully. Result:", result);
    return result.insertId;
  } catch (error) {
    console.error("Database error in addService:", error.message, error.stack);
    throw error;
  }
};

const updateService = async (id, service_name, service_price) => {
  const query =
    "UPDATE Services SET service_name = ?, service_price = ? WHERE id = ?";
  const [result] = await db.execute(query, [service_name, service_price, id]);
  return result.affectedRows > 0;
};

const deleteService = async (id) => {
  const query = "DELETE FROM Services WHERE id = ?";
  const [result] = await db.execute(query, [id]);
  return result.affectedRows > 0;
};
const getServicesByName = async (service_name) => {
  const query = "SELECT * FROM Services WHERE service_name LIKE ?";
  const [results] = await db.execute(query, [`%${service_name}%`]);
  return results;
};

module.exports = {
  getServicesByBusinessId,
  addService,
  updateService,
  deleteService,
  getServicesByName,
};
