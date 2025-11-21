# 🔑 API Keys Setup Instructions

## ⚠️ IMPORTANT: The application requires valid API keys to work properly!

Currently you're getting "Oops! Something went wrong" because the API keys are not configured.

---

## 📺 YouTube Data API v3 Key (REQUIRED for Playlists)

### Step-by-Step Guide:

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com/

2. **Create a New Project**
   - Click "Select a Project" → "New Project"
   - Name it "FlashLearn" or any name
   - Click "Create"

3. **Enable YouTube Data API v3**
   - Go to "APIs & Services" → "Library"
   - Search for "YouTube Data API v3"
   - Click on it and press "Enable"

4. **Create API Key**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "API Key"
   - Copy the generated API key
   - (Optional) Click "Restrict Key" and select "YouTube Data API v3" for security

5. **Add to .env file**
   ```
   YOUTUBE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```

**Free Quota:** 10,000 requests per day (sufficient for development)

---

## 🤖 Google Gemini API Key (REQUIRED for Quiz Generation)

### Step-by-Step Guide:

1. **Go to Google AI Studio**
   - Visit: https://makersuite.google.com/app/apikey
   - OR: https://aistudio.google.com/app/apikey

2. **Get API Key**
   - Sign in with your Google account
   - Click "Get API Key" or "Create API Key"
   - Select your project or create new one
   - Copy the generated API key

3. **Add to .env file**
   ```
   GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```

**Free Tier:** Very generous free quota for testing

---

## 🎙️ AssemblyAI API Key (REQUIRED for Video Transcription)

### Step-by-Step Guide:

1. **Sign Up**
   - Visit: https://www.assemblyai.com/
   - Click "Start for Free"
   - Sign up with email

2. **Get API Key**
   - After login, go to Dashboard
   - Your API key will be visible on the dashboard
   - Copy it

3. **Add to .env file**
   ```
   ASSEMBLYAI_API_KEY=your-assemblyai-api-key-here
   ```

**Free Tier:** 5 hours of transcription per month

---

## ✅ After Adding API Keys:

1. **Save the `.env` file** in the `server` folder

2. **Restart the server:**
   ```powershell
   cd server
   node server.js
   ```

3. **Test the application:**
   - Go to Playlists page
   - Search for "JavaScript tutorials"
   - Should now work without errors! 🎉

---

## 🔍 Troubleshooting:

### "Oops! Something went wrong"
- Check if API keys are added correctly in `.env`
- Make sure there are no extra spaces
- Restart the server after adding keys

### "YouTube API quota exceeded"
- You've used 10,000 requests today
- Wait 24 hours for quota reset
- OR create a new Google Cloud project with new API key

### "Invalid API key"
- Double-check the API key is copied correctly
- Make sure API is enabled in Google Cloud Console
- Check if key restrictions are not too strict

---

## 💡 Quick Start (Development):

For testing without YouTube API, you can:
1. Create a free Google Cloud account (no credit card needed for API key)
2. Follow YouTube API steps above (takes 5 minutes)
3. Add the key to `.env`
4. Restart server

**Note:** All these APIs are FREE for development and testing!
