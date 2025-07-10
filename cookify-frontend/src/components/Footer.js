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
              Nền tảng hỗ trợ gợi ý món ăn từ nguyên liệu sẵn có, giúp bạn nấu ăn ngon và tiết kiệm thời gian.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Liên kết nhanh</h4>
            <ul className="footer-links">
              <li><a href="#home">Trang chủ</a></li>
              <li><a href="#recipes">Công thức</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#about">Về chúng tôi</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Hỗ trợ</h4>
            <ul className="footer-links">
              <li><a href="#help">Hướng dẫn sử dụng</a></li>
              <li><a href="#faq">Câu hỏi thường gặp</a></li>
              <li><a href="#contact">Liên hệ</a></li>
              <li><a href="#feedback">Góp ý</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Theo dõi chúng tôi</h4>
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
              © 2024 Cookify. Tất cả quyền được bảo lưu.
            </p>
            <div className="footer-bottom-links">
              <a href="#privacy">Chính sách bảo mật</a>
              <a href="#terms">Điều khoản sử dụng</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 