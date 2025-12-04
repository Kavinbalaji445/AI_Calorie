# AI Calorie Counter

A simple web application that uses AI to estimate calorie counts from food descriptions.

## Features

- Text-based food description input
- AI-powered calorie estimation using Google Gemini (free tier)
- Clean, modern user interface
- Real-time results display

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Get a free Google Gemini API key:**
   - Go to: https://makersuite.google.com/app/apikey
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy your API key

3. **Set up environment variables:**
   - Create a `.env` file in the project root
   - Add your Gemini API key to `.env`:
     ```
     GEMINI_API_KEY=your_gemini_api_key_here
     ```

4. **Start the server:**
   ```bash
   npm start
   ```

5. **Open your browser:**
   - Navigate to `http://localhost:3000`
   - Enter a food description (e.g., "1 large apple", "chicken breast 200g")
   - Click "Analyze" to get calorie estimates

## Usage

Simply type a food description in the input field and click "Analyze". The AI will estimate the calorie count based on your description.

Examples:
- "1 large apple"
- "chicken breast 200g"
- "2 slices of pizza"
- "bowl of pasta with marinara sauce"

## Technology Stack

- **Frontend**: Vanilla HTML, CSS, JavaScript
- **Backend**: Node.js with Express
- **AI Service**: Google Gemini Pro (free tier available)


