const pool = require("../db/pool");

exports.findByUserId = async (userId) => {
  const { rows } = await pool.query(
    `SELECT o.*, c.brand, c.model, c.year, c.price, c.image_url
     FROM orders o
     JOIN cars c ON o.car_id = c.id
     WHERE o.user_id = $1
     ORDER BY o.created_at DESC`,
    [userId],
  );
  return rows;
};

exports.create = async (userId, carId, status = "Обрабатывается") => {
  const { rows } = await pool.query(
    "INSERT INTO orders (user_id, car_id, status) VALUES ($1, $2, $3) RETURNING *",
    [userId, carId, status],
  );
  return rows[0];
};
