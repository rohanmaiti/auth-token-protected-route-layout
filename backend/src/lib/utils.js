const jwt = require("jsonwebtoken");
const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

const generateToken = (payload, res) => {
  const token = jwt.sign(payload, JWT_SECRET_KEY, { expiresIn: "1d" });
  res.cookie("auth", token, {
    httpOnly: true,
    secure: false
  });
  return token;
};

module.exports = { generateToken };
