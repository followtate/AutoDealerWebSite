const statsService = require("../services/statsService");
const responseHelper = require("../utils/responseHelper");

exports.purchasingPower = async (req, res, next) => {
  try {
    const data = await statsService.purchasingPower();
    responseHelper.success(res, 200, "OK", data);
  } catch (err) {
    next(err);
  }
};
