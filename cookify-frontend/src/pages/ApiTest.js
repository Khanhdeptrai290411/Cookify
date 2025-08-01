import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import AuthService from '../services/authService';
import recipeService from '../services/recipeService';
import './ApiTest.css';

const ApiTest = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [testResults, setTestResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const addResult = (test, success, message, data = null) => {
    setTestResults(prev => [...prev, {
      test,
      success,
      message,
      data,
      timestamp: new Date().toLocaleTimeString()
    }]);
  };

  const clearResults = () => {
    setTestResults([]);
  };

  const testAuth = async () => {
    setLoading(true);
    
    try {
      // Test 1: Check if user is authenticated
      addResult('Authentication Check', isAuthenticated, 
        isAuthenticated ? 'User is authenticated' : 'User is not authenticated', 
        { user: user?.name, email: user?.email }
      );

      // Test 2: Get current user profile
      if (isAuthenticated) {
        try {
          const profile = await AuthService.getProfile();
          addResult('Get Profile', true, 'Profile retrieved successfully', profile);
        } catch (error) {
          addResult('Get Profile', false, error.message || 'Failed to get profile');
        }
      }

      // Test 3: Test logout
      if (isAuthenticated) {
        try {
          await logout();
          addResult('Logout', true, 'Logout successful');
        } catch (error) {
          addResult('Logout', false, error.message || 'Logout failed');
        }
      }

    } catch (error) {
      addResult('General Error', false, error.message || 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  const testLogin = async () => {
    setLoading(true);
    
    try {
      const testCredentials = {
        email: 'test@example.com',
        password: 'password123'
      };

      const result = await AuthService.login(testCredentials);
      addResult('Test Login', true, 'Login test completed', result);
    } catch (error) {
      addResult('Test Login', false, error.message || 'Login test failed');
    } finally {
      setLoading(false);
    }
  };

  const testRegister = async () => {
    setLoading(true);
    
    try {
      const testUserData = {
        name: 'Test User',
        email: `test${Date.now()}@example.com`,
        password: 'password123',
        password_confirmation: 'password123'
      };

      const result = await AuthService.register(testUserData);
      addResult('Test Register', true, 'Registration test completed', result);
    } catch (error) {
      addResult('Test Register', false, error.message || 'Registration test failed');
    } finally {
      setLoading(false);
    }
  };

  const testRecipeAPIs = async () => {
    setLoading(true);
    
    try {
      // Test 1: Test API connection
      try {
        const apiTest = await recipeService.testApi();
        addResult('API Connection Test', true, 'API connection successful', apiTest);
      } catch (error) {
        addResult('API Connection Test', false, error.message || 'API connection failed');
      }

      // Test 2: Get cuisines
      try {
        const cuisines = await recipeService.getCuisines();
        addResult('Get Cuisines', true, 'Cuisines retrieved successfully', cuisines);
      } catch (error) {
        addResult('Get Cuisines', false, error.message || 'Failed to get cuisines');
      }

      // Test 3: Get diets
      try {
        const diets = await recipeService.getDiets();
        addResult('Get Diets', true, 'Diets retrieved successfully', diets);
      } catch (error) {
        addResult('Get Diets', false, error.message || 'Failed to get diets');
      }

      // Test 4: Search recipes
      try {
        const recipes = await recipeService.searchRecipes('chicken');
        addResult('Search Recipes', true, 'Recipe search completed', recipes);
      } catch (error) {
        addResult('Search Recipes', false, error.message || 'Failed to search recipes');
      }

      // Test 5: Search by ingredients
      try {
        const recipes = await recipeService.searchByIngredients(['chicken', 'rice']);
        addResult('Search by Ingredients', true, 'Ingredient search completed', recipes);
      } catch (error) {
        addResult('Search by Ingredients', false, error.message || 'Failed to search by ingredients');
      }

    } catch (error) {
      addResult('Recipe API Error', false, error.message || 'Unknown recipe API error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="api-test-container">
      <div className="api-test-card">
        <div className="api-test-header">
          <h2>API Test Dashboard</h2>
          <p>Test Laravel backend integration</p>
        </div>

        <div className="api-test-status">
          <div className="status-item">
            <span className="status-label">Authentication:</span>
            <span className={`status-value ${isAuthenticated ? 'success' : 'error'}`}>
              {isAuthenticated ? 'Authenticated' : 'Not Authenticated'}
            </span>
          </div>
          {user && (
            <div className="status-item">
              <span className="status-label">User:</span>
              <span className="status-value">{user.name} ({user.email})</span>
            </div>
          )}
        </div>

        <div className="api-test-actions">
          <button 
            className="test-btn primary" 
            onClick={testAuth}
            disabled={loading}
          >
            {loading ? 'Testing...' : 'Test Authentication'}
          </button>
          
          <button 
            className="test-btn secondary" 
            onClick={testLogin}
            disabled={loading}
          >
            {loading ? 'Testing...' : 'Test Login'}
          </button>
          
          <button 
            className="test-btn secondary" 
            onClick={testRegister}
            disabled={loading}
          >
            {loading ? 'Testing...' : 'Test Register'}
          </button>
          
          <button 
            className="test-btn secondary" 
            onClick={testRecipeAPIs}
            disabled={loading}
          >
            {loading ? 'Testing...' : 'Test Recipe APIs'}
          </button>
          
          <button 
            className="test-btn clear" 
            onClick={clearResults}
            disabled={loading}
          >
            Clear Results
          </button>
        </div>

        <div className="api-test-results">
          <h3>Test Results</h3>
          {testResults.length === 0 ? (
            <p className="no-results">No test results yet. Run a test to see results.</p>
          ) : (
            <div className="results-list">
              {testResults.map((result, index) => (
                <div key={index} className={`result-item ${result.success ? 'success' : 'error'}`}>
                  <div className="result-header">
                    <span className="result-test">{result.test}</span>
                    <span className="result-time">{result.timestamp}</span>
                  </div>
                  <div className="result-message">{result.message}</div>
                  {result.data && (
                    <details className="result-data">
                      <summary>View Data</summary>
                      <pre>{JSON.stringify(result.data, null, 2)}</pre>
                    </details>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApiTest; 