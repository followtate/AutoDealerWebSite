const customerModel = require("../models/customerModel");
const matchingService = require("../services/matchingService");
const responseHelper = require("../utils/responseHelper");
const auditService = require("../services/auditService");

exports.getAll = async (req, res, next) => {
  try {
    const customers = await customerModel.findAll();
    responseHelper.success(res, 200, "OK", customers);
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const customer = await customerModel.findById(req.params.id);
    if (!customer)
      return responseHelper.error(res, 404, "Покупатель не найден");
    responseHelper.success(res, 200, "OK", customer);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    // Привязываем покупателя к текущему пользователю, если роль customer
    const data = { ...req.body };
    if (req.user.role === "customer") {
      data.userId = req.user.id;
    }
    const customer = await customerModel.create(data);
    await auditService.log(
      req.user.id,
      "CREATE",
      "customers",
      customer.id,
      data,
    );
    responseHelper.success(res, 201, "Покупатель создан", customer);
  } catch (err) {
    next(err);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const deleted = await customerModel.remove(req.params.id);
    if (!deleted) return responseHelper.error(res, 404, "Покупатель не найден");
    await auditService.log(req.user.id, "DELETE", "customers", req.params.id);
    responseHelper.success(res, 200, "Покупатель удалён");
  } catch (err) {
    next(err);
  }
};

exports.matchCar = async (req, res, next) => {
  try {
    const matches = await matchingService.findCustomersForCar(req.params.carId);
    responseHelper.success(res, 200, "OK", matches);
  } catch (err) {
    next(err);
  }
};

exports.wantedModel = async (req, res, next) => {
  try {
    const customers = await customerModel.findByDesiredModel(req.params.model);
    responseHelper.success(res, 200, "OK", customers);
  } catch (err) {
    next(err);
  }
};
exports.getMyRequests = async (req, res, next) => {
  try {
    const requests = await customerModel.findByUserId(req.user.id);
    responseHelper.success(res, 200, "OK", requests);
  } catch (err) {
    next(err);
  }
};
