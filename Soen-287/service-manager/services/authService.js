const bcrypt = require("bcrypt");
const db = require("../models/db");

const SALT_ROUNDS = 10;

const getUserByEmail = async (email) => {
  const [rows] = await db.execute("SELECT * FROM Users WHERE email = ?", [
    email,
  ]);
  return rows[0];
};

const createUser = async (
  email,
  password,
  role,
  business_id,
  profile_picture
) => {
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  const [result] = await db.execute(
    "INSERT INTO Users (email, password, role, business_id, profile_picture) VALUES (?, ?, ?, ?, ?)",
    [email, hashedPassword, role, business_id, profile_picture]
  );
  return result.insertId;
};
const updateProfilePicture = async (userId, profilePicture) => {
  const query = "UPDATE Users SET profile_picture = ? WHERE id = ?";
  const [result] = await db.execute(query, [profilePicture, userId]);
  return result.affectedRows > 0;
};

const updateBusinessInfo = async (
  userId,
  email,
  business_id,
  profilePicture
) => {
  const updates = [];
  const values = [];

  if (email) {
    updates.push("email = ?");
    values.push(email);
  }
  if (business_id) {
    updates.push("business_id = ?");
    values.push(business_id);
  }
  if (profilePicture) {
    updates.push("profile_picture = ?");
    values.push(profilePicture);
  }

  if (updates.length === 0) return false;

  const query = `UPDATE Users SET ${updates.join(", ")} WHERE id = ?`;
  values.push(userId);

  const [result] = await db.execute(query, values);
  return result.affectedRows > 0;
};

module.exports = {
  getUserByEmail,
  createUser,
  updateProfilePicture,
  updateBusinessInfo, //
};
