import React, { useState } from 'react';
import './Header.css';

const Header = ({ onNavigate, currentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavigation = (page) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <div className="logo-icon">🍳</div>
            <h1 className="logo-text">Cookify</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="nav-desktop">
            <ul className="nav-list">
              <li>
                <button 
                  onClick={() => handleNavigation('home')}
                  className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                >
                  Trang chủ
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('recipes')}
                  className={`nav-link ${currentPage === 'recipes' ? 'active' : ''}`}
                >
                  Công thức
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('blog')}
                  className={`nav-link ${currentPage === 'blog' ? 'active' : ''}`}
                >
                  Blog
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('favorites')}
                  className={`nav-link ${currentPage === 'favorites' ? 'active' : ''}`}
                >
                  Yêu thích
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('profile')}
                  className={`nav-link ${currentPage === 'profile' ? 'active' : ''}`}
                >
                  Cá nhân
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('api-test')}
                  className={`nav-link ${currentPage === 'api-test' ? 'active' : ''}`}
                >
                  API Test
                </button>
              </li>
            </ul>
          </nav>

          {/* Auth Buttons */}
          <div className="auth-buttons">
            <button className="btn btn-secondary">Đăng nhập</button>
            <button className="btn btn-primary">Đăng ký</button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className={`mobile-menu-btn ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className={`nav-mobile ${isMenuOpen ? 'open' : ''}`}>
          <ul className="nav-mobile-list">
            <li>
              <button 
                onClick={() => handleNavigation('home')}
                className={`nav-mobile-link ${currentPage === 'home' ? 'active' : ''}`}
              >
                Trang chủ
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavigation('recipes')}
                className={`nav-mobile-link ${currentPage === 'recipes' ? 'active' : ''}`}
              >
                Công thức
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavigation('blog')}
                className={`nav-mobile-link ${currentPage === 'blog' ? 'active' : ''}`}
              >
                Blog
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavigation('favorites')}
                className={`nav-mobile-link ${currentPage === 'favorites' ? 'active' : ''}`}
              >
                Yêu thích
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavigation('profile')}
                className={`nav-mobile-link ${currentPage === 'profile' ? 'active' : ''}`}
              >
                Cá nhân
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavigation('api-test')}
                className={`nav-mobile-link ${currentPage === 'api-test' ? 'active' : ''}`}
              >
                API Test
              </button>
            </li>
            <li className="nav-mobile-auth">
              <button className="btn btn-secondary btn-full">Đăng nhập</button>
              <button className="btn btn-primary btn-full">Đăng ký</button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header; 