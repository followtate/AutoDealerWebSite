const { Router } = require("express");
const authRoutes = require("./authRoutes");
const carRoutes = require("./carRoutes");
const customerRoutes = require("./customerRoutes");
const dealershipRoutes = require("./dealershipRoutes");
const statsRoutes = require("./statsRoutes");
const auditController = require("../controllers/auditController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const orderRoutes = require("./orderRoutes");
const uploadRoutes = require("./uploadRoutes");
const carImagesRoutes = require("./carImagesRoutes");

const router = Router();

router.use("/auth", authRoutes);
router.use("/cars", carRoutes);
router.use("/customers", customerRoutes);
router.use("/dealerships", dealershipRoutes);
router.use("/orders", orderRoutes);
router.use("/stats", statsRoutes);
router.use("/", carImagesRoutes);
router.use("/upload", uploadRoutes);
router.get(
  "/audit",
  authMiddleware,
  roleMiddleware("admin"),
  auditController.getLogs,
);

module.exports = router;
