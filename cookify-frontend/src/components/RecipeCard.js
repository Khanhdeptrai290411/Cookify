import React, { useState } from 'react';
import './RecipeCard.css';

const RecipeCard = ({ recipe, onRecipeClick }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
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
      <div className="recipe-image">
        <img src={image} alt={title} />
        <div className="recipe-overlay">
          <button 
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            onClick={toggleFavorite}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>
      </div>

      {/* Recipe Content */}
      <div className="recipe-content">
        <h3 className="recipe-title">{title}</h3>
        
        {/* Recipe Meta */}
        <div className="recipe-meta">
          {readyInMinutes && (
            <div className="meta-item">
              <span className="meta-icon">⏱️</span>
              <span>{readyInMinutes} phút</span>
            </div>
          )}
          {servings && (
            <div className="meta-item">
              <span className="meta-icon">👤</span>
              <span>{servings} người</span>
            </div>
          )}
          {rating && (
            <div className="meta-item">
              <span className="meta-icon">⭐</span>
              <span>{rating}</span>
            </div>
          )}
          {calories && (
            <div className="meta-item">
              <span className="meta-icon">🔥</span>
              <span>{Math.round(calories)} cal</span>
            </div>
          )}
        </div>

        {/* Difficulty */}
        {difficulty && (
          <div className="difficulty">
            <span className="difficulty-label">Độ khó:</span>
            <div className="difficulty-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <span 
                  key={star} 
                  className={`difficulty-star ${star <= difficulty ? 'filled' : ''}`}
                >
                  ★
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Matched Ingredients */}
        {(matchedIngredients.length > 0 || ingredients.length > 0) && (
          <div className="ingredients-info">
            <div className="ingredients-count">
              <span className="matched-count">{matchedIngredients.length}</span>
              <span className="separator">/</span>
              <span className="total-count">{ingredients.length}</span>
              <span className="ingredients-label"> nguyên liệu có sẵn</span>
            </div>
            
            <div className="matched-ingredients">
              {matchedIngredients.slice(0, 3).map((ingredient, index) => (
                <span key={index} className="matched-ingredient">
                  {ingredient}
                </span>
              ))}
              {matchedIngredients.length > 3 && (
                <span className="more-ingredients">
                  +{matchedIngredients.length - 3} nữa
                </span>
              )}
            </div>
          </div>
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div className="recipe-tags">
            {tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="recipe-tag">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* View Recipe Button */}
        <button className="view-recipe-btn">
          Xem công thức
        </button>
      </div>
    </div>
  );
};

export default RecipeCard; 