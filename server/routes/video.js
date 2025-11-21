const express = require('express');
const router = express.Router();
const { downloadAndProcess, generateMockQuiz } = require('../controllers/videoController');
const authMiddleware = require('../middlewares/auth.middleware');

// Route to download audio from YouTube video and generate quiz (full process)
router.post('/process-video', authMiddleware.authUser, downloadAndProcess);

// Route to generate mock quiz without processing (for testing)
router.post('/generate-mock-quiz', authMiddleware.authUser, generateMockQuiz);

module.exports = router;
