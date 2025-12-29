// backend/seed.js
const mongoose = require('mongoose');
const Recipe = require('./models/Recipe');
require('dotenv').config();

const sampleData = [
  {
    id: "rec_101",
    name: "Paneer Butter Masala",
    cuisine: "Indian",
    isVegetarian: true,
    prepTimeMinutes: 40,
    ingredients: ["paneer", "tomato", "cream", "butter", "spices"],
    difficulty: "medium",
    instructions: "1. Sauté tomatoes and spices. 2. Blend into a gravy. 3. Add paneer cubes and cream. 4. Simmer for 10 minutes.",
    tags: ["dinner", "rich", "party"]
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Recipe.insertMany(sampleData);
    console.log("Database Seeded!");
    process.exit();
  });