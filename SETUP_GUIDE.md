# 🚀 FlashLearn Setup Guide

## Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (free tier works)

## Quick Setup

### 1. MongoDB Atlas Setup (Required)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a FREE account (M0 cluster)
3. Create a new cluster (takes 3-5 minutes)
4. Click **"Connect"** → **"Connect your application"**
5. Copy the connection string
6. **Important**: Click **"Network Access"** → Add IP → Enter `0.0.0.0/0` (allow from anywhere)
7. Create **Database User** with username and password

### 2. API Keys Setup

#### YouTube API Key (For video search)
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable **YouTube Data API v3**
4. Create credentials → API Key
5. Copy the API key

#### Gemini API Key (For AI quiz generation)
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click **"Get API Key"**
3. Create new API key
4. Copy it

#### AssemblyAI API Key (For audio transcription)
1. Go to [AssemblyAI](https://www.assemblyai.com/)
2. Sign up for free account
3. Go to Dashboard
4. Copy your API key

#### Cloudinary (For file uploads - Optional)
1. Go to [Cloudinary](https://cloudinary.com/)
2. Sign up for free
3. Get your: Cloud Name, API Key, API Secret from Dashboard

### 3. Configure Environment Variables

**Server (.env file in server/ folder):**
```env
PORT=5000
MONGO_URL=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/flashlearn?retryWrites=true&w=majority
JWT_SECRET=your-secret-key-here
NODE_ENV=development

# API Keys
YOUTUBE_API_KEY=your-youtube-api-key
GEMINI_API_KEY=your-gemini-api-key
ASSEMBLYAI_API_KEY=your-assemblyai-api-key

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

**Client (.env file in client/ folder):**
```env
VITE_API_URL=http://localhost:5000
```

### 4. Install Dependencies

```powershell
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 5. Run the Application

**Terminal 1 - Start Backend:**
```powershell
cd server
node server.js
```

**Terminal 2 - Start Frontend:**
```powershell
cd client
npm run dev
```

## Access the Application
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Troubleshooting

### MongoDB Connection Error
- Check if your IP is whitelisted (use 0.0.0.0/0 for all IPs)
- Verify username and password in connection string
- Check if special characters in password are URL encoded

### Port Already in Use
```powershell
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

### Module Not Found
```powershell
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## Features Requiring API Keys
- ✅ **Basic Auth**: Works without external APIs (MongoDB only)
- 🔑 **YouTube Search**: Needs YouTube API Key
- 🔑 **Quiz Generation**: Needs Gemini API Key
- 🔑 **Video Transcription**: Needs AssemblyAI API Key
- 🔑 **PDF Upload**: Needs Cloudinary credentials

## Support
For issues, check the console logs in both terminals for detailed error messages.

