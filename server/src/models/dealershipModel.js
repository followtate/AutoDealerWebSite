const pool = require("../db/pool");

exports.findAll = async () => {
  const { rows } = await pool.query("SELECT * FROM dealerships ORDER BY id");
  return rows;
};
