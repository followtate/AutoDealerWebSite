const { body, param } = require("express-validator");

exports.registerRules = [
  body("username").trim().isLength({ min: 3 }).withMessage("Минимум 3 символа"),
  body("password").isLength({ min: 4 }).withMessage("Минимум 4 символа"),
  body("fullName").notEmpty().withMessage("Укажите ФИО"),
  body("role").optional().isIn(["customer", "manager"]),
];

exports.loginRules = [body("username").notEmpty(), body("password").notEmpty()];

exports.carRules = [
  body("brand").notEmpty(),
  body("model").notEmpty(),
  body("year").isInt({ min: 1900, max: new Date().getFullYear() + 1 }),
  body("powerHp").isInt({ min: 1 }),
  body("transmission").isIn(["АКПП", "МКПП"]),
  body("condition").isIn(["новая", "с пробегом"]),
  body("mileageKm").isInt({ min: 0 }),
  body("price").isFloat({ gt: 0 }),
  body("dealershipId").isInt({ min: 1 }),
];

exports.customerRules = [
  body("fullName").notEmpty(),
  body("maxPrice").isFloat({ gt: 0 }),
];

exports.idParam = [
  param("id").isInt({ min: 1 }).withMessage("ID должен быть целым числом"),
];
