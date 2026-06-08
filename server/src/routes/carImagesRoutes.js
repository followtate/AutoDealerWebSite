const { Router } = require("express");
const controller = require("../controllers/carImageController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const router = Router();

router.post(
  "/cars/:carId/images",
  auth,
  role("manager", "admin"),
  controller.uploadImages,
);
router.get("/cars/:carId/images", controller.getImages);
router.delete(
  "/cars/:carId/images/:imageId",
  auth,
  role("manager", "admin"),
  controller.deleteImage,
);

module.exports = router;
