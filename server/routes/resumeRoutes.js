const express = require('express');
const router = express.Router();
const { uploadResume } = require('../controllers/resumeController');
const authMiddleware = require('../middleware/authMiddleware');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' }); // Temporary storage

router.post('/upload', authMiddleware, upload.single('resume'), uploadResume);

module.exports = router;
