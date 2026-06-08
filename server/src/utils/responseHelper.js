exports.success = (res, status = 200, message = "OK", data = null) => {
  res.status(status).json({
    success: true,
    message,
    data,
  });
};

exports.error = (res, status = 500, message = "Internal Server Error") => {
  res.status(status).json({
    success: false,
    message,
  });
};
