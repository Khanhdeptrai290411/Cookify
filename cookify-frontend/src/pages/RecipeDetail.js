import React, { useState, useEffect } from 'react';
import apiService from '../services/api';
import './RecipeDetail.css';

const RecipeDetail = ({ recipeId, onNavigate }) => {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('instructions');
  const [userRating, setUserRating] = useState(0);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);

  useEffect(() => {
    if (recipeId) {
      loadRecipeDetails();
    }
  }, [recipeId]);

  const loadRecipeDetails = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiService.getRecipeDetails(recipeId);
      
      if (response.success) {
        setRecipe(response.data);
        loadMockComments();
      } else {
        setError(response.message || 'Could not load recipe details');
      }
    } catch (error) {
      console.error('Error loading recipe details:', error);
      setError(error.message || 'An error occurred while loading recipe details');
    } finally {
      setLoading(false);
    }
  };

  const loadMockComments = () => {
    const mockComments = [
      {
        id: 1,
        user: 'John Doe',
        rating: 5,
        comment: 'Great recipe! Easy to follow and delicious.',
        date: '2024-01-15'
      },
      {
        id: 2,
        user: 'Jane Smith',
        rating: 4,
        comment: 'Tasty, but a bit salty for my taste.',
        date: '2024-01-14'
      }
    ];
    setComments(mockComments);
  };

  const handleRatingChange = (rating) => {
    setUserRating(rating);
  };

  const handleSubmitComment = () => {
    if (!comment.trim() || userRating === 0) {
      alert('Please enter a comment and rating');
      return;
    }

    const newComment = {
      id: comments.length + 1,
      user: 'User',
      rating: userRating,
      comment: comment,
      date: new Date().toISOString().split('T')[0]
    };

    setComments([newComment, ...comments]);
    setComment('');
    setUserRating(0);
  };

  if (loading) {
    return (
      <div className="recipe-detail-page">
        <div className="container">
          <div className="loading-container">
            <div className="loading-spinner">🍳</div>
            <h3>Loading recipe details...</h3>
          </div>
        </div>
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="recipe-detail-page">
        <div className="container">
          <div className="error-container">
            <h3>Recipe not found</h3>
            <button 
              className="btn btn-primary"
              onClick={() => window.history.back()}
            >
              Go back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="recipe-detail-page">
      <div className="container">
        <button 
          className="back-btn"
          onClick={() => window.history.back()}
        >
          ← Go back
        </button>

        <div className="recipe-header">
          <div className="recipe-image-container">
            <img src={recipe.image} alt={recipe.title} className="recipe-image" />
          </div>
          
          <div className="recipe-info">
            <h1 className="recipe-title">{recipe.title}</h1>
            
            <div className="recipe-stats">
              <div className="stat-item">
                <span className="stat-icon">⏱️</span>
                <span className="stat-value">{recipe.readyInMinutes} min</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">👤</span>
                <span className="stat-value">{recipe.servings}</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">⭐</span>
                <span className="stat-value">{recipe.rating}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="recipe-tabs">
          <button 
            className={`tab-btn ${activeTab === 'instructions' ? 'active' : ''}`}
            onClick={() => setActiveTab('instructions')}
          >
            Instructions
          </button>
          <button 
            className={`tab-btn ${activeTab === 'ingredients' ? 'active' : ''}`}
            onClick={() => setActiveTab('ingredients')}
          >
            Ingredients
          </button>
          <button 
            className={`tab-btn ${activeTab === 'comments' ? 'active' : ''}`}
            onClick={() => setActiveTab('comments')}
          >
            Comments ({comments.length})
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'instructions' && (
            <div className="instructions-section">
              <h3>Cooking Instructions</h3>
              {recipe.instructions && recipe.instructions.length > 0 ? (
                <ol className="instructions-list">
                  {recipe.instructions.map((instruction, index) => (
                    <li key={index} className="instruction-item">
                      {instruction}
                    </li>
                  ))}
                </ol>
              ) : (
                <p>No detailed instructions available.</p>
              )}
            </div>
          )}

          {activeTab === 'ingredients' && (
            <div className="ingredients-section">
              <h3>Required Ingredients</h3>
              {recipe.ingredients && recipe.ingredients.length > 0 ? (
                <ul className="ingredients-list">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="ingredient-item">
                      <span className="ingredient-checkbox">☐</span>
                      <span className="ingredient-text">
                        {typeof ingredient === 'string' 
                          ? ingredient 
                          : `${ingredient.amount} ${ingredient.unit} ${ingredient.name}`
                        }
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No ingredient information available.</p>
              )}
            </div>
          )}

          {activeTab === 'comments' && (
            <div className="comments-section">
              <h3>Comments & Ratings</h3>
              <div className="comment-form">
                <h4>Add a comment</h4>
                <div className="rating-section">
                  <span>Rating:</span>
                  <div className="rating-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        className={`rating-star ${star <= userRating ? 'filled' : ''}`}
                        onClick={() => handleRatingChange(star)}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your thoughts about this recipe..."
                  className="comment-input"
                  rows="4"
                />
                <button 
                  className="btn btn-primary"
                  onClick={handleSubmitComment}
                >
                  Submit Comment
                </button>
              </div>

              <div className="comments-list">
                {comments.map((comment) => (
                  <div key={comment.id} className="comment-item">
                    <div className="comment-header">
                      <span className="comment-user">{comment.user}</span>
                      <div className="comment-rating">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span 
                            key={star} 
                            className={`comment-star ${star <= comment.rating ? 'filled' : ''}`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="comment-date">{comment.date}</span>
                    </div>
                    <p className="comment-text">{comment.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail; 