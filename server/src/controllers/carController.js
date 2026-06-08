const carModel = require("../models/carModel");
const responseHelper = require("../utils/responseHelper");
const auditService = require("../services/auditService");

exports.getAll = async (req, res, next) => {
  try {
    const filters = req.query;
    const cars = await carModel.findAll(filters);
    responseHelper.success(res, 200, "OK", cars);
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const car = await carModel.findById(req.params.id);
    if (!car) return responseHelper.error(res, 404, "Автомобиль не найден");
    responseHelper.success(res, 200, "OK", car);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const carData = req.body;
    if (req.file) {
      carData.imageUrl = `/images/cars/${req.file.filename}`;
    }
    const car = await carModel.create(carData);
    await auditService.log(req.user.id, "CREATE", "cars", car.id, req.body);
    responseHelper.success(res, 201, "Автомобиль создан", car);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const car = await carModel.update(req.params.id, req.body);
    if (!car) return responseHelper.error(res, 404, "Автомобиль не найден");
    await auditService.log(req.user.id, "UPDATE", "cars", car.id, req.body);
    responseHelper.success(res, 200, "Автомобиль обновлён", car);
  } catch (err) {
    next(err);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const deleted = await carModel.remove(req.params.id);
    if (!deleted) return responseHelper.error(res, 404, "Автомобиль не найден");
    await auditService.log(req.user.id, "DELETE", "cars", req.params.id);
    responseHelper.success(res, 200, "Автомобиль удалён");
  } catch (err) {
    next(err);
  }
};

exports.underMileage = async (req, res, next) => {
  try {
    const maxKm = parseInt(req.query.maxKm, 10) || 30000;
    const cars = await carModel.findUnderMileage(maxKm);
    responseHelper.success(res, 200, "OK", cars);
  } catch (err) {
    next(err);
  }
};

exports.getNewCars = async () => {
  try {
    const cars = await carModel.findNewCars();
    responseHelper.success(res, 200, "OK", cars);
  } catch (err) {
    next(err);
  }
};

exports.mostExpensive = async (req, res, next) => {
  try {
    const car = await carModel.findMostExpensive();
    responseHelper.success(res, 200, "OK", car);
  } catch (err) {
    next(err);
  }
};
