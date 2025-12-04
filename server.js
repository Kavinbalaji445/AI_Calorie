require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Initialize Google Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

// API endpoint for calorie analysis
app.post('/api/analyze', async (req, res) => {
  try {
    const { foodDescription } = req.body;

    if (!foodDescription || foodDescription.trim() === '') {
      return res.status(400).json({ 
        error: 'Food description is required' 
      });
    }

    // Create prompt for Gemini
    const prompt = `You are a nutrition expert. Analyze the following food description and provide detailed nutritional information.
    
Return ONLY a valid JSON object with this exact structure (no markdown, no code blocks, just the JSON):
{
  "food": "name of the food item",
  "calories": number (estimated calories),
  "serving": "serving size description if mentioned, otherwise null",
  "protein": number (grams of protein),
  "carbs": number (grams of carbohydrates),
  "fat": number (grams of fat),
  "fiber": number (grams of dietary fiber),
  "sugar": number (grams of sugar, optional - can be null if not applicable)
}

Food description: "${foodDescription}"

Be accurate and realistic with nutritional estimates. All macronutrient values should be in grams. If the serving size is not specified, estimate for a typical serving. Return only the JSON object, no additional text.`;

    // Call Gemini API
    const geminiResult = await model.generateContent(prompt);
    const response = await geminiResult.response;
    const responseText = response.text().trim();
    
    // Parse JSON response
    let result;
    try {
      // Remove any markdown code blocks if present
      const cleanedResponse = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      result = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error('Error parsing Gemini response:', parseError);
      console.error('Response text:', responseText);
      return res.status(500).json({ 
        error: 'Failed to parse AI response. Please try again.' 
      });
    }

    // Validate response structure
    if (!result.food || typeof result.calories !== 'number') {
      return res.status(500).json({ 
        error: 'Invalid response format from AI service.' 
      });
    }

    // Ensure all macronutrients are numbers (set to 0 if missing)
    result.protein = typeof result.protein === 'number' ? result.protein : 0;
    result.carbs = typeof result.carbs === 'number' ? result.carbs : 0;
    result.fat = typeof result.fat === 'number' ? result.fat : 0;
    result.fiber = typeof result.fiber === 'number' ? result.fiber : 0;
    result.sugar = typeof result.sugar === 'number' ? result.sugar : null;

    res.json(result);

  } catch (error) {
    console.error('Error analyzing food:', error);
    console.error('Error details:', {
      message: error.message,
      status: error.status,
      response: error.response?.data,
      type: error.constructor.name
    });
    
    // Handle Gemini API errors
    if (error.message?.includes('API_KEY') || error.message?.includes('api key')) {
      return res.status(500).json({ 
        error: 'Invalid API key. Please check your Google Gemini API key.' 
      });
    }
    
    if (error.message?.includes('quota') || error.message?.includes('QUOTA')) {
      return res.status(500).json({ 
        error: 'API quota exceeded. Please check your Google Cloud billing or try again later.' 
      });
    }
    
    if (error.message?.includes('rate limit') || error.message?.includes('RATE_LIMIT')) {
      return res.status(500).json({ 
        error: 'API rate limit exceeded. Please try again later.' 
      });
    }
    
    res.status(500).json({ 
      error: `An error occurred: ${error.message || 'Please try again.'}` 
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


