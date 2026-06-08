const pool = require("../db/pool");

exports.create = async (carId, imageUrl, sortOrder = 0) => {
  const { rows } = await pool.query(
    "INSERT INTO car_images (car_id, image_url, sort_order) VALUES ($1, $2, $3) RETURNING *",
    [carId, imageUrl, sortOrder],
  );
  return rows[0];
};

exports.findByCarId = async (carId) => {
  const { rows } = await pool.query(
    "SELECT * FROM car_images WHERE car_id = $1 ORDER BY sort_order, id",
    [carId],
  );
  return rows;
};

exports.delete = async (id) => {
  const { rowCount } = await pool.query(
    "DELETE FROM car_images WHERE id = $1",
    [id],
  );
  return rowCount > 0;
};
