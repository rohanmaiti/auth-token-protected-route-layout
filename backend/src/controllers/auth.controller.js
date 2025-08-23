const User = require("../models/user.model");
const { generateToken } = require("../lib/utils");

const handle_login = async (req, res) => {
  const { email, password, userType } = req.body;
  try {
    const user = await User.findOne({ email, password, userType }); // password should be hashed
    if (user) {
      const payload = user.toObject();
      delete payload.password;
      generateToken(payload, res);
      return res.status(200).json(payload);
    } else {
      res.status(400).json({ message: "User not  exists" });
    }
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Problem in login" });
  }
};

const handle_signup = async (req, res) => {
  try {
    const { email, password, userType } = req.body;
    const user_exists = await User.findOne({ email, password, userType });
    if (user_exists) {
      return res.status(401).json({ message: "User already exists." });
    }

    const newUser = new User({
      email,
      password, // should be hashed
      userType,
    });
    await newUser.save();
    const payload = newUser.toObject();
    delete payload.password;
    generateToken(payload, res);
    return res.status(200).json(payload);
  } catch (error) {
    console.log(error.message);
    return res.status(400).json({ message: "Error in signup" });
  }
};

const logout = (req, res) => {
  res.clearCookie('auth');
  res.status(200).json({ message: 'Logged out' })
}

const check = (req, res) => {
  res.status(200).json(req.user);
};

module.exports = {
  handle_login,
  handle_signup,
  check,
  logout
};
