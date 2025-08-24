const db = require("../models/db");

const getRequestedServicesByBusinessId = async (businessId) => {
  const query = `
        SELECT * FROM RequestedServices 
        WHERE sender_business_id = ? OR receiver_business_id = ?
    `;
  const [results] = await db.execute(query, [businessId, businessId]);
  return results;
};

const addRequestedService = async (
  sender_business_id,
  receiver_business_id,
  price,
  status
) => {
  const query = `
        INSERT INTO RequestedServices (sender_business_id, receiver_business_id, price, status, paid) 
        VALUES (?, ?, ?, ?, false)
    `;
  const [result] = await db.execute(query, [
    sender_business_id,
    receiver_business_id,
    price,
    status,
  ]);
  return result.insertId;
};

const updateRequestedServiceStatus = async (id, status) => {
  const query = `
        UPDATE RequestedServices 
        SET status = ? 
        WHERE id = ? AND paid = false
    `;
  const [result] = await db.execute(query, [status, id]);
  return result.affectedRows > 0;
};

const markRequestedServiceAsPaid = async (id) => {
  const query = `
        UPDATE RequestedServices 
        SET paid = true 
        WHERE id = ?
    `;
  const [result] = await db.execute(query, [id]);
  return result.affectedRows > 0;
};

const deleteRequestedService = async (id) => {
  const query = `
        DELETE FROM RequestedServices 
        WHERE id = ? AND paid = false
    `;
  const [result] = await db.execute(query, [id]);
  return result.affectedRows > 0;
};

module.exports = {
  getRequestedServicesByBusinessId,
  addRequestedService,
  updateRequestedServiceStatus,
  markRequestedServiceAsPaid,
  deleteRequestedService,
};
