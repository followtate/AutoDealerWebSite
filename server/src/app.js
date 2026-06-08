const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const corsOptions = require("./config/corsOptions");
const errorMiddleware = require("./middleware/errorMiddleware");
const routes = require("./routes");
const path = require("path");

const app = express();

// Безопасность
app.use(helmet());
app.use(cors(corsOptions));

// Ограничение запросов
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 минут
  max: 500,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// Парсинг тела запроса
app.use(express.json({ limit: "1mb" }));
app.use("/images", express.static(path.join(__dirname, "../public/images")));

// Маршруты
app.use("/api", routes);

// Обработка ошибок
app.use(errorMiddleware);

module.exports = app;
