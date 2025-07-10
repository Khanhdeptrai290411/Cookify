import React, { useState } from 'react';
import apiService from '../services/api';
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

  const handleRemoveIngredient = (ingredient) => {
    setSelectedIngredients(selectedIngredients.filter(item => item !== ingredient));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (selectedIngredients.length === 0) {
      alert('Vui lòng chọn ít nhất một nguyên liệu');
      return;
    }

    try {
      // Lưu nguyên liệu vào localStorage để sử dụng ở trang recipes
      localStorage.setItem('selectedIngredients', JSON.stringify(selectedIngredients));
      
      // Chuyển đến trang recipes
      onNavigate('recipes');
    } catch (error) {
      console.error('Error:', error);
      alert('Có lỗi xảy ra. Vui lòng thử lại.');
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
                Bạn có gì trong tủ lạnh hôm nay?
              </h1>
              <p className="hero-subtitle">
                Nhập nguyên liệu bạn có, chúng tôi sẽ gợi ý những món ăn ngon nhất!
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
            <h2 className="section-title">Nhập nguyên liệu của bạn</h2>
            
            {/* Input Form */}
            <form onSubmit={handleSubmit} className="ingredients-form">
              <div className="input-group">
                <input
                  type="text"
                  value={ingredients}
                  onChange={handleIngredientInput}
                  placeholder="Nhập nguyên liệu (phân cách bằng dấu phẩy)..."
                  className="ingredients-input"
                />
                <button type="submit" className="btn btn-primary search-btn">
                  🍳 Gợi ý món ăn
                </button>
              </div>
            </form>

            {/* Selected Ingredients */}
            {selectedIngredients.length > 0 && (
              <div className="selected-ingredients">
                <h3>Nguyên liệu đã chọn:</h3>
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
              <h3>Nguyên liệu phổ biến:</h3>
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
          <h2 className="section-title">Tại sao chọn Cookify?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Tìm kiếm thông minh</h3>
              <p>Gợi ý món ăn dựa trên nguyên liệu bạn có sẵn</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⏱️</div>
              <h3>Tiết kiệm thời gian</h3>
              <p>Không cần đi chợ, nấu ngay với nguyên liệu có sẵn</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🥗</div>
              <h3>Đa dạng món ăn</h3>
              <p>Hàng nghìn công thức từ đơn giản đến phức tạp</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💡</div>
              <h3>Mẹo nấu ăn</h3>
              <p>Blog chia sẻ kinh nghiệm và mẹo nấu ăn hữu ích</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 