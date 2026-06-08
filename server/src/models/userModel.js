const pool = require("../db/pool");

exports.findByUsername = async (username) => {
  const { rows } = await pool.query("SELECT * FROM users WHERE username = $1", [
    username,
  ]);
  return rows[0];
};

exports.findById = async (id) => {
  const { rows } = await pool.query(
    "SELECT id, username, role FROM users WHERE id = $1",
    [id],
  );
  return rows[0];
};

exports.create = async ({ username, password, role }) => {
  const { rows } = await pool.query(
    "INSERT INTO users (username, password, role) VALUES ($1, $2, $3) RETURNING id, username, role",
    [username, password, role],
  );
  return rows[0];
};
