const User = require('../models/User');

// @desc    Verify Firebase Token and Sync User
// @route   POST /api/auth/verify
// @access  Public (Token verified in middleware)
const verifyUser = async (req, res) => {
  try {
    // req.user is now the MongoDB user document attached by authMiddleware
    res.status(200).json(req.user);
  } catch (error) {
    console.error('Error in verifyUser:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { verifyUser };
