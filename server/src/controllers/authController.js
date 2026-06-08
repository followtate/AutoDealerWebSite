const bcrypt = require("bcryptjs");
const jwtUtils = require("../utils/jwtUtils");
const userModel = require("../models/userModel");
const customerModel = require("../models/customerModel");
const responseHelper = require("../utils/responseHelper");

exports.register = async (req, res, next) => {
  try {
    const { username, password, fullName, role } = req.body;

    // Проверить уникальность username
    const existing = await userModel.findByUsername(username);
    if (existing) {
      return responseHelper.error(
        res,
        400,
        "Пользователь с таким именем уже существует",
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({
      username,
      password: hashedPassword,
      role: role || "customer",
    });

    // Если роль customer, сразу создать запись в customers
    if (user.role === "customer") {
      await customerModel.create({ userId: user.id, fullName });
    }

    const token = jwtUtils.sign({ id: user.id, role: user.role });
    responseHelper.success(res, 201, "Регистрация успешна", {
      token,
      user: { id: user.id, username: user.username, role: user.role, fullName },
    });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const user = await userModel.findByUsername(username);
    if (!user) {
      return responseHelper.error(res, 401, "Неверные учётные данные");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return responseHelper.error(res, 401, "Неверные учётные данные");
    }

    const token = jwtUtils.sign({ id: user.id, role: user.role });
    responseHelper.success(res, 200, "Вход выполнен", {
      token,
      user: { id: user.id, username: user.username, role: user.role },
    });
  } catch (err) {
    next(err);
  }
};

exports.me = async (req, res, next) => {
  try {
    const user = await userModel.findById(req.user.id);
    if (!user) return responseHelper.error(res, 404, "Пользователь не найден");
    responseHelper.success(res, 200, "OK", {
      id: user.id,
      username: user.username,
      role: user.role,
    });
  } catch (err) {
    next(err);
  }
};
