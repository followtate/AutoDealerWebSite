const { Router } = require("express");
const uploadController = require("../controllers/uploadController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("manager", "admin"),
  uploadController.uploadSingle,
  uploadController.uploadImage,
);

module.exports = router;
