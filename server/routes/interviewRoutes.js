const express = require('express');
const router = express.Router();
const { startInterview, getQuestion, evaluateAnswer } = require('../controllers/interviewController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/start', authMiddleware, startInterview);
router.post('/question', authMiddleware, getQuestion);
router.post('/evaluate', authMiddleware, evaluateAnswer);

module.exports = router;
