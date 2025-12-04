# How to Deploy and Share Your AI Calorie Counter App

## Option 1: Deploy to Render.com (Recommended - Free & Easy)

### Steps:

1. **Create a GitHub Account** (if you don't have one)
   - Go to https://github.com
   - Sign up for free

2. **Upload your code to GitHub**
   - Create a new repository on GitHub
   - Upload all your files (except node_modules and .env)
   - Make sure `.gitignore` includes `node_modules/` and `.env`

3. **Deploy on Render**
   - Go to https://render.com
   - Sign up with your GitHub account
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: ai-calorie-counter (or any name)
     - **Environment**: Node
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
   - Add Environment Variable:
     - **Key**: `GEMINI_API_KEY`
     - **Value**: Your Gemini API key (AIzaSyBafQ2PYSFqoqpRVk9IXfarTzsfD7BK1Go)
   - Click "Create Web Service"
   - Wait 2-3 minutes for deployment
   - Your app will be live at: `https://your-app-name.onrender.com`

4. **Share the URL** with your brother!

---

## Option 2: Deploy to Railway.app (Alternative - Free)

1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add environment variable: `GEMINI_API_KEY` = your API key
6. Click "Deploy"
7. Get your public URL and share it!

---

## Option 3: Quick Share with ngrok (Temporary - For Testing)

If you just want to quickly show it without deploying:

1. **Install ngrok**:
   ```bash
   # Download from https://ngrok.com/download
   # Or install via npm: npm install -g ngrok
   ```

2. **Start your server**:
   ```bash
   node server.js
   ```

3. **In another terminal, run ngrok**:
   ```bash
   ngrok http 3000
   ```

4. **Copy the forwarding URL** (e.g., `https://abc123.ngrok.io`)
5. **Share that URL** with your brother
6. **Note**: This is temporary - URL changes each time you restart ngrok

---

## Option 4: Same Network Access (If on Same WiFi)

If your brother is on the same WiFi network:

1. Find your computer's IP address:
   - Windows: Open PowerShell, type `ipconfig`
   - Look for "IPv4 Address" (e.g., 192.168.1.100)

2. Start your server:
   ```bash
   node server.js
   ```

3. Share this URL with your brother:
   ```
   http://YOUR_IP_ADDRESS:3000
   ```
   Example: `http://192.168.1.100:3000`

4. Make sure Windows Firewall allows port 3000

---

## Recommended: Render.com Deployment

**Render.com is the easiest and most reliable free option!**

After deployment, you'll get a URL like:
`https://ai-calorie-counter.onrender.com`

Share this URL with your brother - he can access it from anywhere!

---

## Important Notes:

- **API Key Security**: Never commit your `.env` file to GitHub
- **Free Tier Limits**: Render free tier spins down after 15 minutes of inactivity (takes ~30 seconds to wake up)
- **Cost**: All options above are FREE for basic usage

