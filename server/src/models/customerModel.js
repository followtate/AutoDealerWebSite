const pool = require("../db/pool");

exports.findAll = async () => {
  const { rows } = await pool.query("SELECT * FROM customers ORDER BY id DESC");
  return rows;
};

exports.findById = async (id) => {
  const { rows } = await pool.query("SELECT * FROM customers WHERE id = $1", [
    id,
  ]);
  return rows[0];
};

exports.create = async (data) => {
  const {
    userId,
    fullName,
    coordinates,
    desiredBrand,
    desiredModel,
    desiredYearMin,
    desiredPowerMin,
    desiredTransmission,
    desiredCondition,
    maxPrice,
  } = data;
  const { rows } = await pool.query(
    `INSERT INTO customers (user_id, full_name, coordinates, desired_brand, desired_model, desired_year_min, desired_power_min, desired_transmission, desired_condition, max_price)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
    [
      userId,
      fullName,
      coordinates,
      desiredBrand,
      desiredModel,
      desiredYearMin,
      desiredPowerMin,
      desiredTransmission,
      desiredCondition,
      maxPrice,
    ],
  );
  return rows[0];
};

exports.remove = async (id) => {
  const { rowCount } = await pool.query("DELETE FROM customers WHERE id = $1", [
    id,
  ]);
  return rowCount > 0;
};

exports.findByDesiredModel = async (model) => {
  const { rows } = await pool.query(
    "SELECT * FROM customers WHERE desired_model ILIKE $1",
    [`%${model}%`],
  );
  return rows;
};

exports.findAllWithWishes = async () => {
  const { rows } = await pool.query(
    "SELECT * FROM customers WHERE desired_brand IS NOT NULL OR desired_model IS NOT NULL",
  );
  return rows;
};

exports.findByUserId = async (userId) => {
  const { rows } = await pool.query(
    "SELECT * FROM customers WHERE user_id = $1",
    [userId],
  );
  return rows;
};
