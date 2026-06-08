const { Router } = require("express");
const carController = require("../controllers/carController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const { carRules, idParam } = require("../utils/validators");
const validate = require("../middleware/validate");
const uploadController = require("../controllers/uploadController");

const router = Router();

router.get("/query/under-mileage", carController.underMileage);
router.get("/query/new", carController.getNewCars);
router.get("/query/most-expensive", carController.mostExpensive);

router.get("/", carController.getAll);
router.get("/:id", validate(idParam), carController.getById);
router.post(
  "/",
  authMiddleware,
  roleMiddleware("manager", "admin"),
  uploadController.uploadSingle,
  validate(carRules),
  carController.create,
);
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("manager", "admin"),
  validate(idParam),
  validate(carRules),
  carController.update,
);
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  validate(idParam),
  carController.delete,
);

module.exports = router;
