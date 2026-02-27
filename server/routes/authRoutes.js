const express = require('express');
const router = express.Router();
const { verifyUser } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/verify', authMiddleware, verifyUser);

module.exports = router;
