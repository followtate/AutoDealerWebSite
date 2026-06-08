const { Router } = require("express");
const statsController = require("../controllers/statsController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = Router();

router.get(
  "/purchasing-power",
  authMiddleware,
  roleMiddleware("manager", "admin"),
  statsController.purchasingPower,
);

module.exports = router;
