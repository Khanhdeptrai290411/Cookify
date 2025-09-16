import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Header.css';

const Header = ({ onNavigate, currentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavigation = (page) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  const handleAuthClick = (action) => {
    if (action === 'login') {
      navigate('/login');
    } else if (action === 'register') {
      navigate('/register');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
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
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('recipes')}
                  className={`nav-link ${currentPage === 'recipes' ? 'active' : ''}`}
                >
                  Recipes
                </button>
              </li>
              {/* <li>
                <button 
                  onClick={() => handleNavigation('blog')}
                  className={`nav-link ${currentPage === 'blog' ? 'active' : ''}`}
                >
                  Blog
                </button>
              </li> */}
              <li>
                <button 
                  onClick={() => handleNavigation('favorites')}
                  className={`nav-link ${currentPage === 'favorites' ? 'active' : ''}`}
                >
                  Favorites
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('profile')}
                  className={`nav-link ${currentPage === 'profile' ? 'active' : ''}`}
                >
                  Profile
                </button>
              </li>
              {/* <li>
                <button 
                  onClick={() => handleNavigation('api-test')}
                  className={`nav-link ${currentPage === 'api-test' ? 'active' : ''}`}
                >
                  API Test
                </button>
              </li> */}
            </ul>
          </nav>

          {/* Auth Buttons */}
          <div className="auth-buttons">
            {isAuthenticated && user ? (
              <div className="user-menu">
                <span className="username">Welcome, {user.name}</span>
                <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>
              </div>
            ) : (
              <>
                <button className="btn btn-secondary" onClick={() => handleAuthClick('login')}>Login</button>
                <button className="btn btn-primary" onClick={() => handleAuthClick('register')}>Sign up</button>
              </>
            )}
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
                Home
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavigation('recipes')}
                className={`nav-mobile-link ${currentPage === 'recipes' ? 'active' : ''}`}
              >
                Recipes
              </button>
            </li>
            {/* <li>
              <button 
                onClick={() => handleNavigation('blog')}
                className={`nav-mobile-link ${currentPage === 'blog' ? 'active' : ''}`}
              >
                Blog
              </button>
            </li> */}
            <li>
              <button 
                onClick={() => handleNavigation('favorites')}
                className={`nav-mobile-link ${currentPage === 'favorites' ? 'active' : ''}`}
              >
                Favorites
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavigation('profile')}
                className={`nav-mobile-link ${currentPage === 'profile' ? 'active' : ''}`}
              >
                Profile
              </button>
            </li>
            {/* <li>
              <button 
                onClick={() => handleNavigation('api-test')}
                className={`nav-mobile-link ${currentPage === 'api-test' ? 'active' : ''}`}
              >
                API Test
              </button>
            </li> */}
            <li className="nav-mobile-auth">
              {isAuthenticated && user ? (
                <div className="mobile-user-menu">
                  <span className="mobile-username">Welcome, {user.name}</span>
                  <button className="btn btn-secondary btn-full" onClick={handleLogout}>Logout</button>
                </div>
              ) : (
                <>
                  <button className="btn btn-secondary btn-full" onClick={() => handleAuthClick('login')}>Login</button>
                  <button className="btn btn-primary btn-full" onClick={() => handleAuthClick('register')}>Sign up</button>
                </>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header; 