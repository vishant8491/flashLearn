const { searchPlaylists } = require("../config/youtube");

async function search(req, res) {
  try {
    const { query } = req.query;
    
    if (!query || query.trim() === '') {
      return res.status(400).json({ 
        success: false,
        error: "Search query is required." 
      });
    }

    console.log('Searching for playlists:', query);
    const playlists = await searchPlaylists(query);
    
    console.log('Found playlists:', playlists.length);
    res.json({ 
      success: true,
      playlists 
    });
  } catch (error) {
    console.error('Search error:', error.message);
    res.status(500).json({ 
      success: false,
      error: error.message || 'Failed to search playlists. Please try again later.' 
    });
  }
}

module.exports = { search };


//Implements the logic for fetching playlists from YouTube API based on a user-provided keyword or query.