import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import recipeService from '../services/recipeService';
import './RecipeDetail.css';

const RecipeDetail = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('instructions');
  const [comments, setComments] = useState([]);
  const [commentContent, setCommentContent] = useState('');
  const [commentRating, setCommentRating] = useState(0);
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    if (id) {
      loadRecipeDetails();
    }
  }, [id]);

  const loadRecipeDetails = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await recipeService.getRecipeDetails(id);
      
      if (response.success) {
        console.log('Recipe data:', response.data); // Debug log
        setRecipe(response.data);
        loadComments();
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

  const loadComments = async () => {
    try {
      const response = await recipeService.getComments(id);
      setComments(response.data || response || []);
    } catch (error) {
      console.error('Error loading comments:', error);
      setComments([]);
    }
  };

  const handleSubmitComment = async () => {
    if (!isAuthenticated) {
      alert('Please login to comment');
      return;
    }

    if (!commentContent.trim()) {
      alert('Please enter a comment');
      return;
    }

    if (commentRating === 0) {
      alert('Please select a rating');
      return;
    }

    setSubmittingComment(true);
    try {
      const commentData = {
        content: commentContent.trim(),
        rating: commentRating
      };

      await recipeService.createComment(id, commentData);
      setCommentContent('');
      setCommentRating(0);
      loadComments(); // Reload comments
    } catch (error) {
      console.error('Error submitting comment:', error);
      alert(error.message || 'Failed to submit comment');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!isAuthenticated) return;

    try {
      await recipeService.deleteComment(commentId);
      loadComments(); // Reload comments
    } catch (error) {
      console.error('Error deleting comment:', error);
      alert(error.message || 'Failed to delete comment');
    }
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
              {recipe.readyInMinutes && (
                <div className="stat-item">
                  <span className="stat-icon">⏱️</span>
                  <span className="stat-value">{recipe.readyInMinutes} min</span>
                </div>
              )}
              {recipe.servings && (
                <div className="stat-item">
                  <span className="stat-icon">👤</span>
                  <span className="stat-value">{recipe.servings}</span>
                </div>
              )}
              {recipe.rating && (
                <div className="stat-item">
                  <span className="stat-icon">⭐</span>
                  <span className="stat-value">{recipe.rating}</span>
                </div>
              )}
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
          {/* Debug section - remove this later */}


          {activeTab === 'instructions' && (
            <div className="instructions-section">
              <h3>Cooking Instructions</h3>
              {recipe.instructions && Array.isArray(recipe.instructions) && recipe.instructions.length > 0 ? (
                <ol className="instructions-list">
                  {recipe.instructions.map((instruction, index) => (
                    <li key={index} className="instruction-item">
                      {instruction}
                    </li>
                  ))}
                </ol>
              ) : recipe.instructions && typeof recipe.instructions === 'string' ? (
                <div className="instructions-text">
                  {recipe.instructions.includes('<ol>') ? (
                    <div dangerouslySetInnerHTML={{ __html: recipe.instructions }} />
                  ) : (
                    <p>{recipe.instructions}</p>
                  )}
                </div>
              ) : (
                <p>No detailed instructions available.</p>
              )}
            </div>
          )}

          {activeTab === 'ingredients' && (
            <div className="ingredients-section">
              <h3>Required Ingredients</h3>
              {recipe.ingredients && Array.isArray(recipe.ingredients) && recipe.ingredients.length > 0 ? (
                <ul className="ingredients-list">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="ingredient-item">
                      <span className="ingredient-checkbox">☐</span>
                      <span className="ingredient-text">
                        {typeof ingredient === 'string' 
                          ? ingredient 
                          : `${ingredient.amount || ''} ${ingredient.unit || ''} ${ingredient.name || ingredient}`
                        }
                      </span>
                    </li>
                  ))}
                </ul>
              ) : recipe.extendedIngredients && Array.isArray(recipe.extendedIngredients) && recipe.extendedIngredients.length > 0 ? (
                <ul className="ingredients-list">
                  {recipe.extendedIngredients.map((ingredient, index) => (
                    <li key={index} className="ingredient-item">
                      <span className="ingredient-checkbox">☐</span>
                      <span className="ingredient-text">
                        {`${ingredient.amount || ''} ${ingredient.unit || ''} ${ingredient.name || ingredient.originalName || ''}`}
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
              <h3>Comments & Reviews</h3>
              
              {/* Comment Form */}
              {isAuthenticated ? (
                <div className="comment-form">
                  <h4>Add a comment</h4>
                  <div className="rating-section">
                    <span>Rating:</span>
                    <div className="rating-stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          className={`rating-star ${star <= commentRating ? 'filled' : ''}`}
                          onClick={() => setCommentRating(star)}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    value={commentContent}
                    onChange={(e) => setCommentContent(e.target.value)}
                    placeholder="Share your thoughts about this recipe..."
                    className="comment-input"
                    rows="4"
                  />
                  <button 
                    className="btn btn-primary"
                    onClick={handleSubmitComment}
                    disabled={submittingComment}
                  >
                    {submittingComment ? 'Submitting...' : 'Submit Comment'}
                  </button>
                </div>
              ) : (
                <div className="login-prompt">
                  <p>Please <a href="/login">login</a> to leave a comment</p>
                </div>
              )}

              {/* Comments List */}
              <div className="comments-list">
                {comments.length > 0 ? (
                  comments.map((comment) => (
                    <div key={comment.id} className="comment-item">
                      <div className="comment-header">
                        <span className="comment-user">{comment.user?.name || 'Anonymous'}</span>
                        {comment.rating > 0 && (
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
                        )}
                        <span className="comment-date">
                          {new Date(comment.created_at).toLocaleDateString()}
                        </span>
                        {isAuthenticated && user?.id === comment.user_id && (
                          <button
                            className="delete-comment-btn"
                            onClick={() => handleDeleteComment(comment.id)}
                          >
                            🗑️
                          </button>
                        )}
                      </div>
                      <p className="comment-text">{comment.content}</p>
                    </div>
                  ))
                ) : (
                  <p className="no-comments">No comments yet. Be the first to comment!</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail; 