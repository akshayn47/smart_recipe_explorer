const mongoose = require('mongoose');

const RecipeSchema = new mongoose.Schema({
  // Custom ID field as per the sample data
  id: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  cuisine: {
    type: String,
    required: true,
    index: true // Indexed for faster search performance
  },
  isVegetarian: {
    type: Boolean,
    default: false
  },
  prepTimeMinutes: {
    type: Number,
    required: true
  },
  ingredients: {
    type: [String],
    required: true,
    validate: [val => val.length > 0, 'Must have at least one ingredient']
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  instructions: {
    type: String,
    required: true
  },
  tags: {
    type: [String],
    index: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Adding a Text Index for the 'name' and 'tags' fields 
// This allows for better keyword searching in the backend routes
RecipeSchema.index({ name: 'text', tags: 'text' });

module.exports = mongoose.model('Recipe', RecipeSchema);