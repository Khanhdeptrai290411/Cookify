import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import RecipeCard from '../components/RecipeCard';
import favoriteService from '../services/favoriteService';
import './Favorites.css';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      setError('Vui lòng đăng nhập để xem favorites');
      setLoading(false);
      return;
    }
    loadFavorites();
  }, [isAuthenticated]);

  const loadFavorites = async () => {
    try {
      setLoading(true);
      setError(null);
      
      if (!isAuthenticated) {
        setError('Vui lòng đăng nhập để xem favorites');
        setLoading(false);
        return;
      }

      const response = await favoriteService.getUserFavorites();
      
      // Transform data để hiển thị đúng format cho RecipeCard
      const transformedFavorites = response.data.map(recipe => ({
        id: recipe.id,
        title: recipe.title,
        image: recipe.image_url || recipe.image, // Sử dụng image_url từ database
        readyInMinutes: recipe.cook_time,
        servings: recipe.servings,
        difficulty: recipe.difficulty || 2,
        rating: recipe.rating,
        calories: recipe.calories,
        ingredients: recipe.ingredients || [],
        instructions: recipe.instructions || [],
        tags: recipe.tags || [],
        cuisine: recipe.cuisine,
        diet: recipe.diet_type
      }));
      
      setFavorites(transformedFavorites);
    } catch (error) {
      console.error('Error loading favorites:', error);
      setError('Có lỗi xảy ra khi tải danh sách favorites');
    } finally {
      setLoading(false);
    }
  };

  const handleRecipeClick = (recipeId) => {
    navigate(`/recipe/${recipeId}`);
  };

  const handleFavoriteRemoved = (recipeId) => {
    // Cập nhật danh sách favorites khi một món ăn bị xóa
    setFavorites(prev => prev.filter(recipe => recipe.id !== recipeId));
  };

  if (loading) {
    return (
      <div className="favorites-page">
        <div className="favorites-container">
          <div className="loading-container">
            <div className="loading-spinner">⏳</div>
            <p>Đang tải danh sách favorites...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="favorites-page">
        <div className="favorites-container">
          <div className="error-container">
            <div className="error-icon">⚠️</div>
            <h2>Không thể tải favorites</h2>
            <p>{error}</p>
            <button 
              className="retry-btn"
              onClick={loadFavorites}
            >
              Thử lại
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-page">
      <div className="favorites-container">
        <div className="favorites-header">
          <h1>Món ăn yêu thích</h1>
          <p>Danh sách những món ăn bạn đã lưu</p>
        </div>

        {favorites.length === 0 ? (
          <div className="empty-favorites">
            <div className="empty-icon">💔</div>
            <h2>Chưa có món ăn yêu thích</h2>
            <p>Hãy tìm kiếm và thêm món ăn vào favorites!</p>
            <button 
              className="browse-btn"
              onClick={() => navigate('/recipes')}
            >
              Tìm kiếm món ăn
            </button>
          </div>
        ) : (
          <div className="favorites-grid">
            {favorites.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onRecipeClick={handleRecipeClick}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites; 