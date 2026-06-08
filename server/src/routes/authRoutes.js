const { Router } = require("express");
const authController = require("../controllers/authController");
const { registerRules, loginRules } = require("../utils/validators");
const validate = require("../middleware/validate");
const authMiddleware = require("../middleware/authMiddleware");

const router = Router();

router.post("/register", validate(registerRules), authController.register);
router.post("/login", validate(loginRules), authController.login);
router.get("/me", authMiddleware, authController.me);

module.exports = router;
