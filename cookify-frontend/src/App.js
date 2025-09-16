import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Recipes from './pages/Recipes';
import RecipeDetail from './pages/RecipeDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import UpdateAccount from './pages/UpdateAccount';
import ApiTest from './pages/ApiTest';
import ApiDebug from './pages/ApiDebug';
import FavoriteTest from './pages/FavoriteTest';
import Favorites from './pages/Favorites';
import './App.css';

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get current page from pathname
  const getCurrentPage = () => {
    const path = location.pathname;
    if (path === '/') return 'home';
    if (path === '/recipes') return 'recipes';
    if (path === '/favorites') return 'favorites';
    if (path === '/login') return 'login';
    if (path === '/register') return 'register';
    if (path === '/profile') return 'profile';
    if (path === '/update-account') return 'update-account';
    // if (path === '/api-test') return 'api-test';
    // if (path === '/api-debug') return 'api-debug';
    // if (path.startsWith('/recipe/')) return 'recipe-detail';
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
      case 'favorites':
        navigate('/favorites');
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
      case 'update-account':
        navigate('/update-account');
        break;
      // case 'api-test':
      //   navigate('/api-test');
      //   break;
      // case 'api-debug':
      //   navigate('/api-debug');
      //   break;
      default:
        navigate('/');
    }
  };

  const handleRecipeClick = (recipeId) => {
    navigate(`/recipe/${recipeId}`);
  };

  return (
    <div className="App">
      <Header onNavigate={handleNavigation} currentPage={getCurrentPage()} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home onNavigate={handleNavigation} />} />
          <Route path="/recipes" element={<Recipes onRecipeClick={handleRecipeClick} />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/update-account" element={<UpdateAccount />} />
            {/* <Route path="/api-test" element={<ApiTest />} />
           <Route path="/api-debug" element={<ApiDebug />} />
           <Route path="/favorite-test" element={<FavoriteTest />} /> */}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
