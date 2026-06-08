const { Router } = require("express");
const orderController = require("../controllers/orderController");
const authMiddleware = require("../middleware/authMiddleware");

const router = Router();

router.get("/my", authMiddleware, orderController.getMyOrders);
router.post("/", authMiddleware, orderController.createOrder);

module.exports = router;
