const { Router } = require("express");
const customerController = require("../controllers/customerController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const { customerRules, idParam } = require("../utils/validators");
const validate = require("../middleware/validate");

const router = Router();

router.get(
  "/",
  authMiddleware,
  roleMiddleware("manager", "admin"),
  customerController.getAll,
);
router.get(
  "/match-car/:carId",
  authMiddleware,
  roleMiddleware("manager", "admin"),
  customerController.matchCar,
);
router.get(
  "/wanted-model/:model",
  authMiddleware,
  roleMiddleware("manager", "admin"),
  customerController.wantedModel,
);
router.get("/my-requests", authMiddleware, customerController.getMyRequests);
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("manager", "admin"),
  validate(idParam),
  customerController.getById,
);
router.post(
  "/",
  authMiddleware,
  validate(customerRules),
  customerController.create,
);
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  validate(idParam),
  customerController.delete,
);

module.exports = router;
