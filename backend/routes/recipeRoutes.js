const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// 1. Search and Filter Recipes
router.get('/', async (req, res) => {
  try {
    const { cuisine, isVegetarian, maxTime, search } = req.query;
    let query = {};

    if (cuisine) query.cuisine = cuisine;
    if (isVegetarian) query.isVegetarian = isVegetarian === 'true';
    if (maxTime) query.prepTimeMinutes = { $lte: parseInt(maxTime) };
    if (search) query.name = { $regex: search, $options: 'i' };

    const recipes = await Recipe.find(query);
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. AI Integration: Explain/Simplify Recipe
router.post('/ai-explain', async (req, res) => {
  const { recipeName, instructions } = req.body;
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Simplify these cooking instructions for "${recipeName}" into easy, bulleted steps for a beginner: ${instructions}`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    res.json({ explanation: response.text() });
  } catch (err) {
    res.status(500).json({ error: "AI Service Unavailable" });
  }
});

module.exports = router;