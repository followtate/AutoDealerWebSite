const responseHelper = require("../utils/responseHelper");

const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return responseHelper.error(res, 401, "Авторизуйтесь");
    }
    if (!allowedRoles.includes(req.user.role)) {
      return responseHelper.error(res, 403, "Недостаточно прав");
    }
    next();
  };
};

module.exports = roleMiddleware;
