// User Controller backed by MySQL + Persistent JSON Store (multi-user safe)
const mockUsers = require("../models/userStore");
const { getPool } = require("../config/mysql");

exports.getAllUsers = async (req, res) => {
  const pool = getPool();
  if (pool) {
    try {
      const [rows] = await pool.query(
        "SELECT id, name, email, gender, role, courses_count, completed_count, quiz_score, learning_progress, status, joined_date FROM users ORDER BY created_at DESC"
      );
      return res.status(200).json({ success: true, count: rows.length, users: rows });
    } catch (err) {
      console.error("[Users GetAll]", err.message);
    }
  }
  return res.status(200).json({
    success: true,
    count: mockUsers.length,
    users: mockUsers.map(({ password, ...safe }) => safe)
  });
};

exports.getUserById = async (req, res) => {
  const { id } = req.params;
  const pool = getPool();
  if (pool) {
    try {
      const [rows] = await pool.query(
        "SELECT id, name, email, gender, role, courses_count, completed_count, quiz_score, learning_progress, status, joined_date FROM users WHERE id = ?",
        [id]
      );
      if (rows.length > 0) {
        return res.status(200).json({ success: true, user: rows[0] });
      }
    } catch (err) {
      console.error("[User GetById]", err.message);
    }
  }
  const user = mockUsers.find((u) => u.id === id) || null;
  if (!user) return res.status(404).json({ success: false, message: "User not found" });
  const { password, ...safe } = user;
  return res.status(200).json({ success: true, user: safe });
};

exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const updates = req.body || {};
  const pool = getPool();

  if (pool) {
    try {
      const fields = [];
      const values = [];
      if (updates.name && String(updates.name).trim()) {
        fields.push("name = ?");
        values.push(String(updates.name).trim());
      }
      if (updates.gender) {
        fields.push("gender = ?");
        values.push(String(updates.gender).trim());
      }
      if (fields.length > 0) {
        values.push(id);
        await pool.query(`UPDATE users SET ${fields.join(", ")} WHERE id = ?`, values);
      }
    } catch (err) {
      console.error("[User Update]", err.message);
    }
  }

  const target = mockUsers.find((u) => u.id === id);
  if (target) {
    if (updates.name) target.name = String(updates.name).trim();
    if (updates.gender) target.gender = updates.gender;
    if (updates.age !== undefined) target.age = updates.age;
    if (updates.emoji) target.emoji = updates.emoji;
    if (typeof mockUsers.save === "function") mockUsers.save();
  }

  return res.status(200).json({
    success: true,
    message: `User ${id} updated successfully`,
    updatedData: updates
  });
};
