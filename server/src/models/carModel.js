const pool = require("../db/pool");

exports.findAll = async (filters = {}) => {
  let query = `
    SELECT c.*, d.name as dealership_name, d.address as dealership_city
    FROM cars c
    LEFT JOIN dealerships d ON c.dealership_id = d.id
    WHERE 1=1
  `;
  const params = [];
  let paramIndex = 1;

  if (filters.brand) {
    query += ` AND c.brand ILIKE $${paramIndex++}`;
    params.push(`%${filters.brand}%`);
  }
  if (filters.country) {
    query += ` AND c.country = $${paramIndex++}`;
    params.push(filters.country);
  }
  if (filters.model) {
    query += ` AND c.model ILIKE $${paramIndex++}`;
    params.push(`%${filters.model}%`);
  }
  if (filters.condition) {
    query += ` AND c.condition = $${paramIndex++}`;
    params.push(filters.condition);
  }
  if (filters.transmission) {
    query += ` AND c.transmission = $${paramIndex++}`;
    params.push(filters.transmission);
  }
  if (filters.minPrice) {
    query += ` AND c.price >= $${paramIndex++}`;
    params.push(filters.minPrice);
  }
  if (filters.maxPrice) {
    query += ` AND c.price <= $${paramIndex++}`;
    params.push(filters.maxPrice);
  }
  if (filters.maxMileage) {
    query += ` AND c.mileage_km <= $${paramIndex++}`;
    params.push(filters.maxMileage);
  }
  if (filters.yearMin) {
    query += ` AND c.year >= $${paramIndex++}`;
    params.push(filters.yearMin);
  }
  if (filters.yearMax) {
    query += ` AND c.year <= $${paramIndex++}`;
    params.push(filters.yearMax);
  }
  if (filters.search) {
    query += ` AND (c.brand ILIKE $${paramIndex} OR c.model ILIKE $${paramIndex++})`;
    params.push(`%${filters.search}%`);
  }

  // Сортировка
  if (filters._sort) {
    const allowedSorts = ["price", "year", "created_at"];
    const sortField = allowedSorts.includes(filters._sort)
      ? filters._sort
      : "id";
    const order = filters._order === "asc" ? "ASC" : "DESC";
    query += ` ORDER BY c.${sortField} ${order}`;
  } else {
    query += " ORDER BY c.id DESC";
  }

  // Лимит
  if (filters._limit) {
    query += ` LIMIT $${paramIndex++}`;
    params.push(parseInt(filters._limit, 10));
  }

  const { rows } = await pool.query(query, params);
  return rows;
};

exports.findById = async (id) => {
  const carQuery = `
    SELECT c.*, d.name as dealership_name, d.address as dealership_city
    FROM cars c
    LEFT JOIN dealerships d ON c.dealership_id = d.id
    WHERE c.id = $1
  `;
  const { rows: carRows } = await pool.query(carQuery, [id]);
  if (carRows.length === 0) return null;
  const car = carRows[0];
  const { rows: images } = await pool.query(
    "SELECT * FROM car_images WHERE car_id = $1 ORDER BY sort_order, id",
    [id],
  );
  car.images = images;
  return car;
};

exports.create = async (data) => {
  const {
    brand,
    model,
    year,
    powerHp,
    transmission,
    condition,
    mileageKm,
    features,
    price,
    dealershipId,
    imageUrl,
  } = data;
  const { rows } = await pool.query(
    `INSERT INTO cars (brand, model, year, power_hp, transmission, condition, mileage_km, features, price, dealership_id, image_url)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
    [
      brand,
      model,
      year,
      powerHp,
      transmission,
      condition,
      mileageKm || 0,
      features,
      price,
      dealershipId,
      imageUrl,
    ],
  );
  return rows[0];
};

exports.update = async (id, data) => {
  const fields = [];
  const params = [];
  let paramIndex = 1;

  for (const [key, value] of Object.entries(data)) {
    const dbKey = camelToSnake(key);
    if (
      [
        "brand",
        "model",
        "year",
        "powerHp",
        "transmission",
        "condition",
        "mileageKm",
        "features",
        "price",
        "dealershipId",
        "imageUrl",
      ].includes(key)
    ) {
      fields.push(`${dbKey} = $${paramIndex++}`);
      params.push(value);
    }
  }

  if (fields.length === 0) return null;
  params.push(id);
  const query = `UPDATE cars SET ${fields.join(", ")} WHERE id = $${paramIndex} RETURNING *`;
  const { rows } = await pool.query(query, params);
  return rows[0];
};

exports.remove = async (id) => {
  const { rowCount } = await pool.query("DELETE FROM cars WHERE id = $1", [id]);
  return rowCount > 0;
};

exports.findUnderMileage = async (maxKm) => {
  const { rows } = await pool.query(
    `SELECT c.*, d.name as dealership_name, d.address as dealership_city
     FROM cars c
     LEFT JOIN dealerships d ON c.dealership_id = d.id
     WHERE c.condition = 'с пробегом' AND c.mileage_km < $1`,
    [maxKm],
  );
  return rows;
};

exports.findNewCars = async () => {
  const { rows } = await pool.query(
    `SELECT c.*, d.name as dealership_name, d.address as dealership_city
     FROM cars c
     LEFT JOIN dealerships d ON c.dealership_id = d.id
     WHERE c.condition = 'новая'`,
  );
  return rows;
};

exports.findMostExpensive = async () => {
  const { rows } = await pool.query(
    `SELECT c.*, d.name as dealership_name, d.address as dealership_city
     FROM cars c
     LEFT JOIN dealerships d ON c.dealership_id = d.id
     ORDER BY c.price DESC LIMIT 1`,
  );
  return rows[0];
};

// Вспомогательная функция camelCase -> snake_case
function camelToSnake(str) {
  return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
}
