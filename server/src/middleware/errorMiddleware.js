const logger = require("../utils/logger");

// eslint-disable-next-line no-unused-vars
const errorMiddleware = (err, req, res, _next) => {
  logger.error(err.stack);
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: err.message || "Внутренняя ошибка сервера",
  });
};

module.exports = errorMiddleware;
