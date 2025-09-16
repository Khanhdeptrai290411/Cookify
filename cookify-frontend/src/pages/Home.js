import React, { useState } from 'react';
import recipeService from '../services/recipeService';
import './Home.css';

const Home = ({ onNavigate }) => {
  const [ingredients, setIngredients] = useState('');
  const [selectedIngredients, setSelectedIngredients] = useState([]);

  // Danh sách nguyên liệu phổ biến
  const commonIngredients = [
    'Chicken', 'Pork', 'Beef', 'Fish', 'Shrimp', 'Eggs',
    'Rice', 'Noodles', 'Bread', 'Potatoes', 'Carrots', 'Onions',
    'Garlic', 'Ginger', 'Chili', 'Tomatoes', 'Leafy greens', 'Water spinach',
    'Mushrooms', 'Tofu', 'Milk', 'Cheese', 'Butter', 'Cooking oil'
  ];
  

  const handleIngredientInput = (e) => {
    setIngredients(e.target.value);
  };

  const handleAddIngredient = (ingredient) => {
    if (!selectedIngredients.includes(ingredient)) {
      setSelectedIngredients([...selectedIngredients, ingredient]);
    }
  };

  const handleAddFromInput = () => {
    if (ingredients.trim()) {
      const inputIngredients = ingredients
        .split(',')
        .map(ingredient => ingredient.trim())
        .filter(ingredient => ingredient.length > 0)
        .filter(ingredient => !selectedIngredients.includes(ingredient));
      
      if (inputIngredients.length > 0) {
        setSelectedIngredients([...selectedIngredients, ...inputIngredients]);
        setIngredients(''); // Clear input after adding
      }
    }
  };

  const handleRemoveIngredient = (ingredient) => {
    setSelectedIngredients(selectedIngredients.filter(item => item !== ingredient));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Process text input ingredients
    let allIngredients = [...selectedIngredients];
    
    if (ingredients.trim()) {
      // Split by comma and clean up each ingredient
      const inputIngredients = ingredients
        .split(',')
        .map(ingredient => ingredient.trim())
        .filter(ingredient => ingredient.length > 0)
        .filter(ingredient => !allIngredients.includes(ingredient)); // Avoid duplicates
      
      allIngredients = [...allIngredients, ...inputIngredients];
    }
    
    if (allIngredients.length === 0) {
      alert('Please select or enter at least one ingredient');
      return;
    }

    console.log('Searching with ingredients:', allIngredients);

    try {
      // Save ingredients to localStorage for use on recipes page
      localStorage.setItem('selectedIngredients', JSON.stringify(allIngredients));
      
      // Navigate to recipes page
      onNavigate('recipes');
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred. Please try again.');
    }
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                What do you have in the refrigerator today?
              </h1>
              <p className="hero-subtitle">
                Enter the ingredients you have, we will suggest the best food!
              </p>
            </div>
            
            <div className="hero-image">
              <div className="food-illustration">
                🍳🥘🥗
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients Input Section */}
      <section className="ingredients-section">
        <div className="container">
          <div className="ingredients-card">
            <h2 className="section-title">Enter your raw materials</h2>
            
            {/* Input Form */}
            <form onSubmit={handleSubmit} className="ingredients-form">
              <div className="input-group">
                <input
                  type="text"
                  value={ingredients}
                  onChange={handleIngredientInput}
                  placeholder="Enter ingredients (separated by commas)..."
                  className="ingredients-input"
                />
                <button 
                  type="button"
                  onClick={handleAddFromInput}
                  className="btn btn-secondary add-btn"
                  disabled={!ingredients.trim()}
                >
                  ➕ Add
                </button>
                <button type="submit" className="btn btn-primary search-btn">
                  🍳 Search Recipes
                </button>
              </div>
            </form>

            {/* Selected Ingredients */}
            {selectedIngredients.length > 0 && (
              <div className="selected-ingredients">
                <h3>Selected ingredients:</h3>
                <div className="ingredients-tags">
                  {selectedIngredients.map((ingredient, index) => (
                    <span key={index} className="ingredient-tag">
                      {ingredient}
                      <button
                        onClick={() => handleRemoveIngredient(ingredient)}
                        className="remove-btn"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Common Ingredients */}
            <div className="common-ingredients">
              <h3>Common raw materials:</h3>
              <div className="ingredients-grid">
                {commonIngredients.map((ingredient, index) => (
                  <button
                    key={index}
                    onClick={() => handleAddIngredient(ingredient)}
                    className="ingredient-chip"
                    disabled={selectedIngredients.includes(ingredient)}
                  >
                    {ingredient}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why choose Cookify?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Smart search</h3>
              <p>Suggestions for dishes based on the ingredients you are available</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⏱️</div>
              <h3>Save time</h3>
              <p>No need to go to the market, cook immediately with available ingredients</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🥗</div>
              <h3>Diverse dishes</h3>
              <p>Thousands of formulas from simple to complex</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💡</div>
              <h3>Cooking tips</h3>
              <p>Blog sharing experiences and useful cooking tips</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 