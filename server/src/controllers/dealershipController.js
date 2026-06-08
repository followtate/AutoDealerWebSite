const dealershipModel = require("../models/dealershipModel");
const responseHelper = require("../utils/responseHelper");

exports.getAll = async (req, res, next) => {
  try {
    const dealerships = await dealershipModel.findAll();
    responseHelper.success(res, 200, "OK", dealerships);
  } catch (err) {
    next(err);
  }
};
