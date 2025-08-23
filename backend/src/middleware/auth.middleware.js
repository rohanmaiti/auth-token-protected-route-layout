const jwt = require("jsonwebtoken");
const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;
const User = require("../models/user.model");
const protectedRoute = async (req, res, next) => {
  try {
    const token = req?.cookies?.auth;
    if (!token) {
      return res.status(401).json({ message: "Unauthorised 1 !!" });
    }
    const verify = jwt.verify(token, JWT_SECRET_KEY);
    if (!verify) {
      return res.status(402).json({ message: "Unauthorised 2 !!" });
    }

    const user = await User.findOne({ _id: verify._id }).select("-password");
    if (!user) {
      return res.status(402).json({ message: "Unauthorised 3 !!" });
    }
    req.user = user;
    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Error in authorisation !!" });
  }
};
module.exports = { protectedRoute };
