import React, { useState, useEffect } from 'react';
import RecipeCard from '../components/RecipeCard';
import recipeService from '../services/recipeService';
import './Recipes.css';

const Recipes = ({ onRecipeClick }) => {
  const [filters, setFilters] = useState({
    cookingTime: '',
    difficulty: '',
    diet: '',
    sortBy: 'match'
  });

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [cuisines, setCuisines] = useState([]);
  const [diets, setDiets] = useState([]);

  useEffect(() => {
    const savedIngredients = localStorage.getItem('selectedIngredients');
    if (savedIngredients) {
      const ingredients = JSON.parse(savedIngredients);
      setSelectedIngredients(ingredients);
      // Only search if we have ingredients
      if (ingredients && ingredients.length > 0) {
        searchRecipes(ingredients);
      }
    }
  }, []);

  useEffect(() => {
    // Only load cuisines and diets if they haven't been loaded yet
    if (cuisines.length === 0 && diets.length === 0) {
      loadCuisinesAndDiets();
    }
  }, [cuisines.length, diets.length]);

  const loadCuisinesAndDiets = async () => {
    try {
      const [cuisinesData, dietsData] = await Promise.all([
        recipeService.getCuisines(),
        recipeService.getDiets()
      ]);
      
      // RecipeService now returns arrays directly
      setCuisines(Array.isArray(cuisinesData) ? cuisinesData : []);
      setDiets(Array.isArray(dietsData) ? dietsData : []);
    } catch (error) {
      console.error('Error loading cuisines and diets:', error);
      // Set empty arrays as fallback
      setCuisines([]);
      setDiets([]);
    }
  };

  const searchRecipes = async (ingredients, searchFilters = {}) => {
    if (!ingredients || ingredients.length === 0) return;

    setLoading(true);
    setError(null);

    try {
      const options = {
        maxReadyTime: searchFilters.cookingTime ? parseInt(searchFilters.cookingTime) : 60,
        diet: searchFilters.diet || '',
        cuisine: searchFilters.cuisine || '',
        number: 20,
        ranking: 2
      };

      const response = await recipeService.searchByIngredients(ingredients, options);
      
      if (response.success) {
        setRecipes(response.data.recipes || response.recipes || []);
      } else {
        setError(response.message || 'Could not find recipes');
      }
    } catch (error) {
      console.error('Search error:', error);
      setError(error.message || 'An error occurred while searching');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (filterType, value) => {
    const newFilters = {
      ...filters,
      [filterType]: value
    };
    setFilters(newFilters);
    if (selectedIngredients.length > 0) {
      searchRecipes(selectedIngredients, newFilters);
    }
  };

  const clearFilters = () => {
    const clearedFilters = {
      cookingTime: '',
      difficulty: '',
      diet: '',
      sortBy: 'match'
    };
    setFilters(clearedFilters);
    if (selectedIngredients.length > 0) {
      searchRecipes(selectedIngredients, clearedFilters);
    }
  };

  const sortedRecipes = [...recipes].sort((a, b) => {
    switch (filters.sortBy) {
      case 'match':
        return (b.matchPercentage || 0) - (a.matchPercentage || 0);
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      case 'time':
        return (a.readyInMinutes || 0) - (b.readyInMinutes || 0);
      default:
        return 0;
    }
  });

  const filteredRecipes = sortedRecipes.filter(recipe => {
    if (filters.difficulty && recipe.difficulty !== parseInt(filters.difficulty)) {
      return false;
    }
    return true;
  });

  if (loading) {
    return (
      <div className="recipes-page">
        <div className="container">
          <div className="loading-container">
            <div className="loading-spinner">🍳</div>
            <h3>Searching for recipes...</h3>
            <p>Please wait a moment</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="recipes-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Recipe Suggestions</h1>
          <p className="page-subtitle">
            {selectedIngredients.length > 0 ? (
              <>
                Found {filteredRecipes.length} recipes for ingredients: 
                <span className="ingredients-highlight">
                  {selectedIngredients.join(', ')}
                </span>
              </>
            ) : (
              'Please select ingredients to search for recipes'
            )}
          </p>
        </div>

        {error && (
          <div className="error-message">
            <p>❌ {error}</p>
            <button onClick={() => searchRecipes(selectedIngredients, filters)}>
              Try again
            </button>
          </div>
        )}

        {selectedIngredients.length > 0 && (
          <div className="filters-section">
            <div className="filters-card">
              <h3 className="filters-title">Filters</h3>
              <div className="filters-grid">
                <div className="filter-group">
                  <label className="filter-label">Cooking Time</label>
                  <select 
                    value={filters.cookingTime}
                    onChange={(e) => handleFilterChange('cookingTime', e.target.value)}
                    className="filter-select"
                  >
                    <option value="">All</option>
                    <option value="15">Under 15 minutes</option>
                    <option value="30">15-30 minutes</option>
                    <option value="45">30-45 minutes</option>
                    <option value="60">45-60 minutes</option>
                    <option value="120">Over 60 minutes</option>
                  </select>
                </div>
                <div className="filter-group">
                  <label className="filter-label">Difficulty</label>
                  <select 
                    value={filters.difficulty}
                    onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                    className="filter-select"
                  >
                    <option value="">All</option>
                    <option value="1">Easy (1 star)</option>
                    <option value="2">Medium (2 stars)</option>
                    <option value="3">Hard (3 stars)</option>
                    <option value="4">Very Hard (4 stars)</option>
                    <option value="5">Expert (5 stars)</option>
                  </select>
                </div>
                <div className="filter-group">
                  <label className="filter-label">Diet</label>
                  <select 
                    value={filters.diet}
                    onChange={(e) => handleFilterChange('diet', e.target.value)}
                    className="filter-select"
                  >
                    <option value="">All</option>
                    {Array.isArray(diets) && diets.map(diet => (
                      <option key={diet} value={diet}>{diet}</option>
                    ))}
                  </select>
                </div>
                <div className="filter-group">
                  <label className="filter-label">Sort by</label>
                  <select 
                    value={filters.sortBy}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                    className="filter-select"
                  >
                    <option value="match">Best Match</option>
                    <option value="rating">Highest Rated</option>
                    <option value="time">Cooking Time</option>
                  </select>
                </div>
              </div>
              <button 
                className="clear-filters-btn"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}

        <div className="recipes-section">
          {filteredRecipes.length > 0 ? (
            <div className="recipes-grid">
              {filteredRecipes.map(recipe => (
                <RecipeCard key={recipe.id} recipe={recipe} onRecipeClick={onRecipeClick} />
              ))}
            </div>
          ) : selectedIngredients.length > 0 ? (
            <div className="no-results">
              <div className="no-results-icon">🍽️</div>
              <h3>No matching recipes found</h3>
              <p>Try changing filters or adding more ingredients</p>
              <button 
                className="btn btn-primary"
                onClick={() => window.history.back()}
              >
                Go back to ingredients
              </button>
            </div>
          ) : (
            <div className="no-ingredients">
              <div className="no-ingredients-icon">🥘</div>
              <h3>No ingredients selected</h3>
              <p>Please go back to the home page to select ingredients</p>
              <button 
                className="btn btn-primary"
                onClick={() => window.history.back()}
              >
                Go back to home
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Recipes; 