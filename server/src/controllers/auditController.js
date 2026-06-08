const auditModel = require("../models/auditModel");
const responseHelper = require("../utils/responseHelper");

exports.getLogs = async (req, res, next) => {
  try {
    const logs = await auditModel.findAll(req.query);
    responseHelper.success(res, 200, "OK", logs);
  } catch (err) {
    next(err);
  }
};
