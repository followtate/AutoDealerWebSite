const { Pool } = require("pg");
const dbConfig = require("../config/db");

const pool = new Pool(dbConfig);

pool.on("error", (err) => {
  console.error("Неожиданная ошибка пула PostgreSQL:", err);
  process.exit(-1);
});

module.exports = pool;
