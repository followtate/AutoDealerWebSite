require("dotenv").config();
const app = require("./app");
const logger = require("./utils/logger");
const initDb = require("./db/initDb");

const PORT = process.env.PORT || 5000;

initDb()
  .then(() => {
    logger.info("Подключение к PostgreSQL установлено, таблицы готовы");
    app.listen(PORT, () => {
      logger.info(`Сервер запущен на порту ${PORT}`);
    });
  })
  .catch((err) => {
    logger.error("Ошибка инициализации БД:", err);
    process.exit(1);
  });
