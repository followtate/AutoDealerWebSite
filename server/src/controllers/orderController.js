const orderModel = require("../models/orderModel");
const responseHelper = require("../utils/responseHelper");

exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await orderModel.findByUserId(req.user.id);
    responseHelper.success(res, 200, "OK", orders);
  } catch (err) {
    next(err);
  }
};

exports.createOrder = async (req, res, next) => {
  try {
    const { carId, status } = req.body;
    const order = await orderModel.create(req.user.id, carId, status);
    responseHelper.success(res, 201, "Заказ создан", order);
  } catch (err) {
    next(err);
  }
};
