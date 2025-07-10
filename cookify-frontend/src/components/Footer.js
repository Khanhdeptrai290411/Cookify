import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <div className="logo-icon">🍳</div>
              <h3 className="logo-text">Cookify</h3>
            </div>
            <p className="footer-description">
            The platform supports suggesting dishes from available ingredients, helping you cook well and save time.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Fast link</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#recipes">Recipe</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#about">About us</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Support</h4>
            <ul className="footer-links">
              <li><a href="#help">Instructions for use</a></li>
              <li><a href="#faq">Frequently asked questions</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#feedback">Comment</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Follow us</h4>
            <div className="social-links">
              <a href="#facebook" className="social-link" aria-label="Facebook">
                📘
              </a>
              <a href="#instagram" className="social-link" aria-label="Instagram">
                📷
              </a>
              <a href="#youtube" className="social-link" aria-label="YouTube">
                📺
              </a>
              <a href="#tiktok" className="social-link" aria-label="TikTok">
                🎵
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © 2024 Cookify. All rights are reserved.
            </p>
            <div className="footer-bottom-links">
              <a href="#privacy">Privacy policy</a>
              <a href="#terms">Terms of use</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 