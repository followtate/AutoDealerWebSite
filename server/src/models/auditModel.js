const pool = require("../db/pool");

exports.create = async ({ userId, action, entity, entityId, details }) => {
  await pool.query(
    "INSERT INTO audit_log (user_id, action, entity, entity_id, details) VALUES ($1, $2, $3, $4, $5)",
    [userId, action, entity, entityId, details],
  );
};

exports.findAll = async (filters = {}) => {
  let query = "SELECT * FROM audit_log WHERE 1=1";
  const params = [];
  let paramIndex = 1;

  if (filters.userId) {
    query += ` AND user_id = $${paramIndex++}`;
    params.push(filters.userId);
  }
  if (filters.action) {
    query += ` AND action = $${paramIndex++}`;
    params.push(filters.action);
  }
  query += " ORDER BY created_at DESC LIMIT 200";
  const { rows } = await pool.query(query, params);
  return rows;
};
