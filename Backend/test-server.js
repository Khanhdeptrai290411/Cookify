const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Simple routes for testing
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Test server is running'
  });
});

app.get('/api/recipes/cuisines', (req, res) => {
  res.json({
    success: true,
    data: ['Italian', 'Chinese', 'Mexican']
  });
});

app.get('/api/recipes/diets', (req, res) => {
  res.json({
    success: true,
    data: ['Vegetarian', 'Vegan', 'Gluten Free']
  });
});

app.get('/api/recipes/:recipeId', (req, res) => {
  res.json({
    success: true,
    data: {
      id: req.params.recipeId,
      title: 'Test Recipe'
    }
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Test server running on port ${PORT}`);
}); 