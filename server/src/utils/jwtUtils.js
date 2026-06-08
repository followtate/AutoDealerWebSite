const jwt = require("jsonwebtoken");
const config = require("../config/jwt");

exports.sign = (payload) => {
  return jwt.sign(payload, config.secret, { expiresIn: config.expiresIn });
};

exports.verify = (token) => {
  return jwt.verify(token, config.secret);
};
