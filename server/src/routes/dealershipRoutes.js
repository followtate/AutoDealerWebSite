const { Router } = require("express");
const dealershipController = require("../controllers/dealershipController");

const router = Router();
router.get("/", dealershipController.getAll);
module.exports = router;
