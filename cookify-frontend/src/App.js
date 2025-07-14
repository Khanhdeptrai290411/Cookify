import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Recipes from './pages/Recipes';
import RecipeDetail from './pages/RecipeDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import ApiTest from './pages/ApiTest';
import './App.css';

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get current page from pathname
  const getCurrentPage = () => {
    const path = location.pathname;
    if (path === '/') return 'home';
    if (path === '/recipes') return 'recipes';
    if (path === '/login') return 'login';
    if (path === '/register') return 'register';
    if (path === '/profile') return 'profile';
    if (path === '/api-test') return 'api-test';
    if (path.startsWith('/recipe/')) return 'recipe-detail';
    return 'home';
  };

  const handleNavigation = (page) => {
    switch (page) {
      case 'home':
        navigate('/');
        break;
      case 'recipes':
        navigate('/recipes');
        break;
      case 'login':
        navigate('/login');
        break;
      case 'register':
        navigate('/register');
        break;
      case 'profile':
        navigate('/profile');
        break;
      case 'api-test':
        navigate('/api-test');
        break;
      default:
        navigate('/');
    }
  };

  return (
    <div className="App">
      <Header onNavigate={handleNavigation} currentPage={getCurrentPage()} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home onNavigate={handleNavigation} />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/api-test" element={<ApiTest />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
