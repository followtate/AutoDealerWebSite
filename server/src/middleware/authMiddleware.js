const jwtUtils = require("../utils/jwtUtils");
const userModel = require("../models/userModel");
const responseHelper = require("../utils/responseHelper");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return responseHelper.error(res, 401, "Требуется авторизация");
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwtUtils.verify(token);
    const user = await userModel.findById(decoded.id);

    if (!user) {
      return responseHelper.error(res, 401, "Пользователь не найден");
    }

    req.user = { id: user.id, username: user.username, role: user.role };
    next();
  } catch (err) {
    return responseHelper.error(res, 401, "Недействительный токен");
  }
};

module.exports = authMiddleware;
