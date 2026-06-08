const carImageModel = require("../models/carImageModel");
const responseHelper = require("../utils/responseHelper");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) =>
    cb(null, path.join(__dirname, "../../public/images/cars")),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } }).array(
  "images",
  10,
);

exports.uploadImages = (req, res, next) => {
  upload(req, res, async (err) => {
    if (err) return responseHelper.error(res, 400, err.message);
    try {
      const carId = req.params.carId;
      if (!req.files || req.files.length === 0) {
        return responseHelper.error(res, 400, "Файлы не загружены");
      }
      const images = [];
      for (const file of req.files) {
        const url = `/images/cars/${file.filename}`;
        images.push(await carImageModel.create(carId, url));
      }
      responseHelper.success(res, 201, "Изображения добавлены", images);
    } catch (err) {
      next(err);
    }
  });
};

exports.getImages = async (req, res, next) => {
  try {
    const images = await carImageModel.findByCarId(req.params.carId);
    responseHelper.success(res, 200, "OK", images);
  } catch (err) {
    next(err);
  }
};

exports.deleteImage = async (req, res, next) => {
  try {
    const ok = await carImageModel.delete(req.params.imageId);
    if (!ok) return responseHelper.error(res, 404, "Изображение не найдено");
    responseHelper.success(res, 200, "Удалено");
  } catch (err) {
    next(err);
  }
};
