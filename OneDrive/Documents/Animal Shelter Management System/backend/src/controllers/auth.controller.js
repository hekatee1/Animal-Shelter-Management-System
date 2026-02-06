const User = require('../models/User');
const generateToken = require('../utils/token');

const register = async (req, res, next) => {
  try {
    return res.status(403).json({
      success: false,
      message: 'Account registration is disabled. Please use the adoption or volunteer forms instead.',
    });
  } catch (error) {
    return next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const { password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    if (user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Admin access only' });
    }

    const token = generateToken(user);
    const userData = user.toObject();
    delete userData.password;

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: { user: userData, token },
    });
  } catch (error) {
    return next(error);
  }
};

const getProfile = async (req, res) => {
  return res.status(200).json({
    success: true,
    data: { user: req.user },
  });
};

module.exports = {
  register,
  login,
  getProfile,
};

