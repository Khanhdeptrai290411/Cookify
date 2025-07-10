import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Recipes from './pages/Recipes';
import RecipeDetail from './pages/RecipeDetail';
import ApiTest from './pages/ApiTest';
import './App.css';

function App() {
  // Simple routing logic
  const [currentPage, setCurrentPage] = React.useState('home');
  const [selectedRecipeId, setSelectedRecipeId] = React.useState(null);

  const handleNavigation = (page) => {
    setCurrentPage(page);
    setSelectedRecipeId(null);
  };

  const handleRecipeClick = (recipeId) => {
    setSelectedRecipeId(recipeId);
    setCurrentPage('recipe-detail');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'recipes':
        return <Recipes onRecipeClick={handleRecipeClick} />;
      case 'recipe-detail':
        return <RecipeDetail recipeId={selectedRecipeId} onNavigate={handleNavigation} />;
      case 'api-test':
        return <ApiTest />;
      case 'home':
      default:
        return <Home onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="App">
      <Header onNavigate={setCurrentPage} currentPage={currentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
