const express = require("express");
const { search } = require("../controllers/searchController");

const router = express.Router();

// Health check endpoint to verify API key is configured
router.get("/search/health", (req, res) => {
    const apiKey = process.env.YOUTUBE_API_KEY;
    const isConfigured = apiKey && 
                        !apiKey.includes('YOUR_REAL') && 
                        !apiKey.includes('dummy') &&
                        apiKey.length > 30;
    
    res.json({
        success: true,
        youtubeApiConfigured: isConfigured,
        message: isConfigured 
            ? 'YouTube API is configured and ready' 
            : 'YouTube API key needs to be configured in .env file'
    });
});

router.get("/search", search);

module.exports = router;
