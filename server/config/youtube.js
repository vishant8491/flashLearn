require("dotenv").config();
const axios = require("axios");

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;
const BASE_URL = "https://www.googleapis.com/youtube/v3";

// Mock data for testing without API key
const getMockPlaylists = (query) => {
  const queryLower = query.toLowerCase();
  
  // Topic-specific thumbnails for different instructors
  const topicThumbnails = {
    'javascript': {
      instructor1: 'https://i.ytimg.com/vi/sscX432bMZo/hqdefault.jpg',  // Apna College
      instructor2: 'https://i.ytimg.com/vi/zBPeGR48_vE/hqdefault.jpg',  // Chai aur Code
      instructor3: 'https://i.ytimg.com/vi/W6NZfCO5SIk/hqdefault.jpg'   // Programming with Mosh
    },
    'python': {
      instructor1: 'https://i.ytimg.com/vi/ERCMXc8x7mc/hqdefault.jpg',  // Apna College
      instructor2: 'https://i.ytimg.com/vi/vLqTf2b6GZw/hqdefault.jpg',  // Code with Harry
      instructor3: 'https://i.ytimg.com/vi/_uQrJ0TkZlc/hqdefault.jpg'   // Programming with Mosh
    },
    'java': {
      instructor1: 'https://i.ytimg.com/vi/yRpLlJmRo2w/hqdefault.jpg',  // Apna College
      instructor2: 'https://i.ytimg.com/vi/rZ41y93P2Qo/hqdefault.jpg',  // Kunal Kushwaha
      instructor3: 'https://i.ytimg.com/vi/UmnCZ7-9yDY/hqdefault.jpg'   // Smart Programming
    },
    'react': {
      instructor1: 'https://i.ytimg.com/vi/RGKi6LSPDLU/hqdefault.jpg',  // Chai aur Code
      instructor2: 'https://i.ytimg.com/vi/EHTWMpD6S_0/hqdefault.jpg',  // Apna College
      instructor3: 'https://i.ytimg.com/vi/Ke90Tje7VS0/hqdefault.jpg'   // Programming with Mosh
    },
    'nodejs': {
      instructor1: 'https://i.ytimg.com/vi/BLl32FvcdVM/hqdefault.jpg',  // Code with Harry
      instructor2: 'https://i.ytimg.com/vi/ChVE-JbtYbM/hqdefault.jpg',  // Chai aur Code
      instructor3: 'https://i.ytimg.com/vi/Oe421EPjeBE/hqdefault.jpg'   // freeCodeCamp
    },
    'node': {
      instructor1: 'https://i.ytimg.com/vi/BLl32FvcdVM/hqdefault.jpg',  // Code with Harry
      instructor2: 'https://i.ytimg.com/vi/ChVE-JbtYbM/hqdefault.jpg',  // Chai aur Code
      instructor3: 'https://i.ytimg.com/vi/Oe421EPjeBE/hqdefault.jpg'   // freeCodeCamp
    },
    'html': {
      instructor1: 'https://i.ytimg.com/vi/HcOc7P5BMi4/hqdefault.jpg',  // Code with Harry
      instructor2: 'https://i.ytimg.com/vi/6mbwJ2xhgzM/hqdefault.jpg',  // Apna College
      instructor3: 'https://i.ytimg.com/vi/G3e-cpL7ofc/hqdefault.jpg'   // SuperSimpleDev
    },
    'css': {
      instructor1: 'https://i.ytimg.com/vi/ESnrn1kAD4E/hqdefault.jpg',  // Code with Harry
      instructor2: 'https://i.ytimg.com/vi/ESnrn1kAD4E/hqdefault.jpg',  // Apna College
      instructor3: 'https://i.ytimg.com/vi/1Rs2ND1ryYc/hqdefault.jpg'   // freeCodeCamp
    },
    'sql': {
      instructor1: 'https://i.ytimg.com/vi/hlGoQC332VM/hqdefault.jpg',  // Apna College
      instructor2: 'https://i.ytimg.com/vi/323H_mOOWQ4/hqdefault.jpg',  // Gate Smashers
      instructor3: 'https://i.ytimg.com/vi/HXV3zeQKqGY/hqdefault.jpg'   // freeCodeCamp
    },
    'git': {
      instructor1: 'https://i.ytimg.com/vi/gwWKnnCMQ5c/hqdefault.jpg',  // Apna College
      instructor2: 'https://i.ytimg.com/vi/Ez8F0nW6S-w/hqdefault.jpg',  // Kunal Kushwaha
      instructor3: 'https://i.ytimg.com/vi/RGOj5yH7evk/hqdefault.jpg'   // freeCodeCamp
    },
    'c++': {
      instructor1: 'https://i.ytimg.com/vi/z9bZufPHFLU/hqdefault.jpg',  // Apna College
      instructor2: 'https://i.ytimg.com/vi/yGB9jhsEsr8/hqdefault.jpg',  // Code with Harry
      instructor3: 'https://i.ytimg.com/vi/8jLOx1hD3_o/hqdefault.jpg'   // freeCodeCamp
    },
    'cpp': {
      instructor1: 'https://i.ytimg.com/vi/z9bZufPHFLU/hqdefault.jpg',  // Apna College
      instructor2: 'https://i.ytimg.com/vi/yGB9jhsEsr8/hqdefault.jpg',  // Code with Harry
      instructor3: 'https://i.ytimg.com/vi/8jLOx1hD3_o/hqdefault.jpg'   // freeCodeCamp
    },
    'typescript': {
      instructor1: 'https://i.ytimg.com/vi/30LWjhZzg50/hqdefault.jpg',  // Chai aur Code
      instructor2: 'https://i.ytimg.com/vi/d56mG7DezGs/hqdefault.jpg',  // Programming with Mosh
      instructor3: 'https://i.ytimg.com/vi/BwuLxPH8IDs/hqdefault.jpg'   // freeCodeCamp
    },
    'dsa': {
      instructor1: 'https://i.ytimg.com/vi/5_5oE5lgrhw/hqdefault.jpg',  // Apna College
      instructor2: 'https://i.ytimg.com/vi/rZ41y93P2Qo/hqdefault.jpg',  // Kunal Kushwaha
      instructor3: 'https://i.ytimg.com/vi/AT14lCXuMKI/hqdefault.jpg'   // Take U Forward
    },
    'mongodb': {
      instructor1: 'https://i.ytimg.com/vi/J6mDkcqU_ZE/hqdefault.jpg',  // Code with Harry
      instructor2: 'https://i.ytimg.com/vi/oSIv-E60NiU/hqdefault.jpg',  // Chai aur Code
      instructor3: 'https://i.ytimg.com/vi/c2M-rlkkT5o/hqdefault.jpg'   // Web Dev Simplified
    },
    'express': {
      instructor1: 'https://i.ytimg.com/vi/7H_QH9nipNs/hqdefault.jpg',  // Chai aur Code
      instructor2: 'https://i.ytimg.com/vi/SccSCuHhOw0/hqdefault.jpg',  // Code with Harry
      instructor3: 'https://i.ytimg.com/vi/Oe421EPjeBE/hqdefault.jpg'   // freeCodeCamp
    }
  };
  
  // Find matching thumbnails or use defaults
  let thumbnails = {
    instructor1: 'https://i.ytimg.com/vi/sscX432bMZo/hqdefault.jpg',
    instructor2: 'https://i.ytimg.com/vi/zBPeGR48_vE/hqdefault.jpg',
    instructor3: 'https://i.ytimg.com/vi/W6NZfCO5SIk/hqdefault.jpg'
  };
  
  let channelNames = {
    instructor1: "Apna College",
    instructor2: "Chai aur Code",
    instructor3: "Programming with Mosh"
  };
  
  // Check if query contains any of the topics
  for (const [topic, thumbs] of Object.entries(topicThumbnails)) {
    if (queryLower.includes(topic)) {
      thumbnails = thumbs;
      
      // Update channel names based on topic
      if (topic === 'javascript') {
        channelNames = {
          instructor1: "Apna College",
          instructor2: "Chai aur Code",
          instructor3: "Programming with Mosh"
        };
      } else if (topic === 'java') {
        channelNames = {
          instructor1: "Apna College",
          instructor2: "Kunal Kushwaha",
          instructor3: "Smart Programming"
        };
      } else if (topic === 'python') {
        channelNames = {
          instructor1: "Apna College",
          instructor2: "Code with Harry",
          instructor3: "Programming with Mosh"
        };
      } else if (topic === 'react') {
        channelNames = {
          instructor1: "Chai aur Code",
          instructor2: "Apna College",
          instructor3: "Programming with Mosh"
        };
      } else if (topic === 'nodejs' || topic === 'node') {
        channelNames = {
          instructor1: "Code with Harry",
          instructor2: "Chai aur Code",
          instructor3: "freeCodeCamp"
        };
      } else if (topic === 'html') {
        channelNames = {
          instructor1: "Code with Harry",
          instructor2: "Apna College",
          instructor3: "SuperSimpleDev"
        };
      } else if (topic === 'css') {
        channelNames = {
          instructor1: "Code with Harry",
          instructor2: "Apna College",
          instructor3: "freeCodeCamp"
        };
      } else if (topic === 'sql') {
        channelNames = {
          instructor1: "Apna College",
          instructor2: "Gate Smashers",
          instructor3: "freeCodeCamp"
        };
      } else if (topic === 'git') {
        channelNames = {
          instructor1: "Apna College",
          instructor2: "Kunal Kushwaha",
          instructor3: "freeCodeCamp"
        };
      } else if (topic === 'c++' || topic === 'cpp') {
        channelNames = {
          instructor1: "Apna College",
          instructor2: "Code with Harry",
          instructor3: "freeCodeCamp"
        };
      } else if (topic === 'typescript') {
        channelNames = {
          instructor1: "Chai aur Code",
          instructor2: "Programming with Mosh",
          instructor3: "freeCodeCamp"
        };
      } else if (topic === 'dsa') {
        channelNames = {
          instructor1: "Apna College",
          instructor2: "Kunal Kushwaha",
          instructor3: "Take U Forward"
        };
      } else if (topic === 'mongodb') {
        channelNames = {
          instructor1: "Code with Harry",
          instructor2: "Chai aur Code",
          instructor3: "Web Dev Simplified"
        };
      } else if (topic === 'express') {
        channelNames = {
          instructor1: "Chai aur Code",
          instructor2: "Code with Harry",
          instructor3: "freeCodeCamp"
        };
      }
      
      break;
    }
  }
  
  // Return different playlists based on search query
  const playlists = [
    {
      id: { playlistId: `PL_${queryLower}_1` },
      snippet: {
        title: `${query} Complete Tutorial - Beginner to Advanced`,
        description: `Master ${query} with this comprehensive tutorial series. Perfect for beginners and advanced learners.`,
        thumbnails: {
          default: { url: thumbnails.instructor1, width: 120, height: 90 },
          medium: { url: thumbnails.instructor1, width: 320, height: 180 },
          high: { url: thumbnails.instructor1, width: 480, height: 360 }
        },
        channelTitle: channelNames.instructor1
      }
    },
    {
      id: { playlistId: `PL_${queryLower}_2` },
      snippet: {
        title: `${query} Crash Course 2024`,
        description: `Quick crash course on ${query} covering all essential topics.`,
        thumbnails: {
          default: { url: thumbnails.instructor2, width: 120, height: 90 },
          medium: { url: thumbnails.instructor2, width: 320, height: 180 },
          high: { url: thumbnails.instructor2, width: 480, height: 360 }
        },
        channelTitle: channelNames.instructor2
      }
    },
    {
      id: { playlistId: `PL_${queryLower}_3` },
      snippet: {
        title: `Learn ${query} in 30 Days`,
        description: `30-day ${query} learning plan with daily lessons and projects.`,
        thumbnails: {
          default: { url: thumbnails.instructor3, width: 120, height: 90 },
          medium: { url: thumbnails.instructor3, width: 320, height: 180 },
          high: { url: thumbnails.instructor3, width: 480, height: 360 }
        },
        channelTitle: channelNames.instructor3
      }
    }
  ];
  
  return playlists;
};

async function searchPlaylists(query) {
  try {
    // Check if API key is configured
    if (!YOUTUBE_API_KEY || YOUTUBE_API_KEY.includes('PASTE_YOUR') || YOUTUBE_API_KEY.includes('YOUR_REAL')) {
      console.log('⚠️  YouTube API key not configured. Using mock data for testing.');
      console.log('💡 To use real YouTube data, add your API key to .env file');
      return getMockPlaylists(query);
    }

    const url = `${BASE_URL}/search?part=snippet&type=playlist&q=${encodeURIComponent(query)}&maxResults=10&key=${YOUTUBE_API_KEY}`;
    const response = await axios.get(url);
    
    if (!response.data || !response.data.items) {
      throw new Error('No results found from YouTube API');
    }
    
    return response.data.items;
  } catch (error) {
    console.error('YouTube API Error:', error.response?.data || error.message);
    
    if (error.response?.status === 403 || error.response?.status === 400) {
      console.log('⚠️  YouTube API error. Using mock data instead.');
      return getMockPlaylists(query);
    }
    
    throw error;
  }
}

async function fetchPlaylistDetails(playlistId) {
  try {
    // Check if API key is configured
    if (!YOUTUBE_API_KEY || YOUTUBE_API_KEY.includes('PASTE_YOUR') || YOUTUBE_API_KEY.includes('YOUR_REAL')) {
      console.log('⚠️  YouTube API key not configured. Using mock playlist data for testing.');
      return getMockPlaylistVideos(playlistId);
    }

    const url = `${BASE_URL}/playlistItems?part=snippet&playlistId=${playlistId}&maxResults=50&key=${YOUTUBE_API_KEY}`;
    const response = await axios.get(url);
    
    if (!response.data || !response.data.items) {
      throw new Error('No videos found in this playlist');
    }
    
    return response.data.items;
  } catch (error) {
    console.error('YouTube API Error:', error.response?.data || error.message);
    
    if (error.response?.status === 403 || error.response?.status === 404 || error.response?.status === 400) {
      console.log('⚠️  YouTube API error. Using mock playlist data instead.');
      return getMockPlaylistVideos(playlistId);
    }
    
    throw error;
  }
}

// Mock playlist videos for testing - returns different videos based on playlist ID
const getMockPlaylistVideos = (playlistId) => {
  // Extract topic from playlist ID
  const topic = playlistId.replace('PL_', '').split('_')[0];
  
  // Define different video sets for different topics
  const videoSets = {
    'javascript': [
      { id: 'W6NZfCO5SIk', title: 'JavaScript Tutorial for Beginners', channel: 'Programming with Mosh' },
      { id: 'PkZNo7MFNFg', title: 'Learn JavaScript - Full Course for Beginners', channel: 'freeCodeCamp' },
      { id: 'jS4aFq5-91M', title: 'JavaScript Programming - Full Course', channel: 'freeCodeCamp' },
      { id: '8dWL3wF_OMw', title: 'JavaScript Crash Course For Beginners', channel: 'Traversy Media' }
    ],
    'python': [
      { id: '_uQrJ0TkZlc', title: 'Python Tutorial - Python for Beginners', channel: 'Programming with Mosh' },
      { id: 'rfscVS0vtbw', title: 'Learn Python - Full Course for Beginners', channel: 'freeCodeCamp' },
      { id: 'kqtD5dpn9C8', title: 'Python for Everybody - Full Course', channel: 'freeCodeCamp' },
      { id: 'JJmcL1N2KQs', title: 'Python Django Web Framework', channel: 'freeCodeCamp' }
    ],
    'java': [
      { id: 'eIrMbAQSU34', title: 'Java Tutorial for Beginners', channel: 'Programming with Mosh' },
      { id: 'grEKMHGYyns', title: 'Java Programming for Beginners', channel: 'freeCodeCamp' },
      { id: 'A74TOX803D0', title: 'Java Full Course', channel: 'Amigoscode' },
      { id: 'xk4_1vDrzzo', title: 'Java Tutorial for Beginners', channel: 'Programming with Mosh' }
    ],
    'react': [
      { id: 'bMknfKXIFA8', title: 'React Course - Beginners Tutorial', channel: 'freeCodeCamp' },
      { id: 'Ke90Tje7VS0', title: 'React JS - React Tutorial for Beginners', channel: 'Programming with Mosh' },
      { id: 'w7ejDZ8SWv8', title: 'React JS Crash Course', channel: 'Traversy Media' },
      { id: 'DLX62G4lc44', title: 'Learn React In 30 Minutes', channel: 'Web Dev Simplified' }
    ],
    'nodejs': [
      { id: 'Oe421EPjeBE', title: 'Node.js and Express.js - Full Course', channel: 'freeCodeCamp' },
      { id: 'TlB_eWDSMt4', title: 'Node.js Tutorial for Beginners', channel: 'Programming with Mosh' },
      { id: 'fBNz5xF-Kx4', title: 'Node.js Crash Course', channel: 'Traversy Media' },
      { id: 'ENrzD9HAZK4', title: 'Node.js Ultimate Beginner Guide', channel: 'James Q Quick' }
    ]
  };
  
  // Default videos if topic not found
  const defaultVideos = [
    { id: 'W6NZfCO5SIk', title: 'JavaScript Tutorial for Beginners - Full Course', channel: 'Programming with Mosh' },
    { id: '_uQrJ0TkZlc', title: 'Python Tutorial - Python for Beginners Full Course', channel: 'Programming with Mosh' },
    { id: 'G3e-cpL7ofc', title: 'HTML & CSS Full Course - Beginner to Pro', channel: 'SuperSimpleDev' },
    { id: 'bMknfKXIFA8', title: 'React Course - Beginners Tutorial for React', channel: 'freeCodeCamp' },
    { id: 'Oe421EPjeBE', title: 'Node.js and Express.js - Full Course', channel: 'freeCodeCamp' },
    { id: 'eIrMbAQSU34', title: 'Java Programming for Beginners', channel: 'Programming with Mosh' },
    { id: 'HXV3zeQKqGY', title: 'SQL Tutorial - Full Database Course', channel: 'freeCodeCamp' },
    { id: 'RGOj5yH7evk', title: 'Git and GitHub for Beginners', channel: 'freeCodeCamp' }
  ];
  
  // Get videos for the topic or use default
  const videos = videoSets[topic] || defaultVideos;
  
  // Convert to YouTube API format
  return videos.map((video, index) => ({
    snippet: {
      title: video.title,
      description: `Learn from this comprehensive tutorial. ${video.title} covers everything you need to know to get started.`,
      channelTitle: video.channel,
      position: index,
      resourceId: {
        videoId: video.id
      },
      thumbnails: {
        default: { url: `https://i.ytimg.com/vi/${video.id}/default.jpg` },
        high: { url: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg` }
      }
    }
  }));
};

module.exports = { searchPlaylists, fetchPlaylistDetails };


/*
Provides reusable functions to:
Search for playlists based on user queries.
Fetch details (like videos) from a specific playlist.
*/