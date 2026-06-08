const pool = require("../db/pool");

exports.purchasingPower = async () => {
  const custResult = await pool.query(
    "SELECT SUM(max_price) as total_customer_budget FROM customers",
  );
  const carResult = await pool.query(
    "SELECT SUM(price) as total_car_value FROM cars",
  );

  return {
    totalCustomerBudget: parseFloat(
      custResult.rows[0].total_customer_budget || 0,
    ),
    totalCarValue: parseFloat(carResult.rows[0].total_car_value || 0),
  };
};
