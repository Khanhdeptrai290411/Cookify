import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import favoriteService from '../services/favoriteService';
import './RecipeCard.css';

const RecipeCard = ({ recipe, onRecipeClick }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  // Kiểm tra trạng thái favorite khi component mount
  useEffect(() => {
    const checkFavoriteStatus = async () => {
      if (!isAuthenticated) {
        setIsFavorite(false);
        return;
      }

      try {
        const response = await favoriteService.checkFavoriteStatus(recipe.id);
        console.log('Favorite status response:', response); // Debug log
        setIsFavorite(response.data?.is_favorited || false);
      } catch (error) {
        console.error('Error checking favorite status:', error);
        console.error('Full error:', error.response?.data); // More detailed error
        setIsFavorite(false);
      }
    };

    checkFavoriteStatus();
  }, [recipe.id, isAuthenticated]);

  const toggleFavorite = async (e) => {
    e.stopPropagation();
    
    // Kiểm tra xem user đã đăng nhập chưa
    if (!isAuthenticated) {
      alert('Vui lòng đăng nhập để thêm món ăn vào favorites!');
      return;
    }

    setIsLoading(true);
    
    try {
      // Gửi thông tin món ăn để lưu vào database
      const recipeData = {
        title: recipe.title,
        readyInMinutes: recipe.readyInMinutes,
        servings: recipe.servings,
        diet: recipe.diet,
        image: recipe.image,
        difficulty: recipe.difficulty,
        calories: recipe.calories,
        ingredients: recipe.ingredients,
        instructions: recipe.instructions,
        cuisine: recipe.cuisine,
        tags: recipe.tags
      };

      const response = await favoriteService.toggleFavorite(recipe.id, recipeData);
      setIsFavorite(response.data.is_favorited);
      
      // Hiển thị thông báo
      const message = response.data.is_favorited 
        ? 'Đã thêm vào favorites!' 
        : 'Đã xóa khỏi favorites!';
      
      // Có thể thêm toast notification ở đây
      console.log(message);
      
    } catch (error) {
      console.error('Error toggling favorite:', error);
      alert('Có lỗi xảy ra: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const {
    id,
    title,
    image,
    readyInMinutes,
    difficulty,
    servings,
    ingredients = [],
    matchedIngredients = [],
    rating,
    tags = [],
    calories,
    matchPercentage,
    usedIngredientCount = 0,
    missedIngredientCount = 0
  } = recipe;

  // Calculate match percentage if not provided
  const calculatedMatchPercentage = matchPercentage || 
    (ingredients.length > 0 ? Math.round((matchedIngredients.length / ingredients.length) * 100) : 0);

  return (
    <div className="recipe-card" onClick={() => onRecipeClick && onRecipeClick(id)}>
      {/* Recipe Image */}
      <div className="recipe-image-container">
        <img 
          src={image} 
          alt={title} 
          className="recipe-image"
          onError={(e) => {
            e.target.src = '/placeholder-recipe.jpg';
          }}
        />
        <button 
          className={`favorite-button ${isFavorite ? 'favorited' : ''} ${isLoading ? 'loading' : ''}`}
          onClick={toggleFavorite}
          disabled={isLoading}
        >
          {isLoading ? (
            <span className="loading-spinner">⏳</span>
          ) : (
            <span className="heart-icon">
              {isFavorite ? '❤️' : '🤍'}
            </span>
          )}
        </button>
      </div>

      {/* Recipe Info */}
      <div className="recipe-info">
        <h3 className="recipe-title">{title}</h3>
        
        <div className="recipe-meta">
          <span className="cooking-time">⏱️ {readyInMinutes} phút</span>
          <span className="difficulty">⭐ {difficulty || 2}/5</span>
          <span className="servings">👥 {servings} người</span>
        </div>

        {/* Match Percentage for ingredient search */}
        {calculatedMatchPercentage > 0 && (
          <div className="match-info">
            <div className="match-percentage">
              <span className="percentage-text">{calculatedMatchPercentage}%</span>
              <span className="match-label">khớp nguyên liệu</span>
            </div>
            <div className="ingredient-counts">
              <span className="used-count">✅ {usedIngredientCount} có sẵn</span>
              <span className="missed-count">❌ {missedIngredientCount} thiếu</span>
            </div>
          </div>
        )}

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="recipe-tags">
            {tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="tag">
                {tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="tag more-tags">+{tags.length - 3}</span>
            )}
          </div>
        )}

        {/* Calories */}
        {calories && (
          <div className="calories-info">
            <span className="calories-text">🔥 {calories} cal</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeCard; 