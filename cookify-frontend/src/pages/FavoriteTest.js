import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import favoriteService from '../services/favoriteService';

const FavoriteTest = () => {
  const { user, isAuthenticated } = useAuth();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const addResult = (test, success, data, error = null) => {
    setResults(prev => [...prev, { 
      test, 
      success, 
      data, 
      error, 
      timestamp: new Date().toLocaleTimeString() 
    }]);
  };

  const testCheckStatus = async () => {
    setLoading(true);
    try {
      const result = await favoriteService.checkFavoriteStatus(123);
      addResult('Check Status', true, result);
    } catch (error) {
      addResult('Check Status', false, null, error.message);
    }
    setLoading(false);
  };

  const testToggle = async () => {
    setLoading(true);
    try {
      const recipeData = {
        title: 'Test Recipe',
        readyInMinutes: 30,
        servings: 4,
        image: 'https://example.com/image.jpg'
      };
      const result = await favoriteService.toggleFavorite(123, recipeData);
      addResult('Toggle Favorite', true, result);
    } catch (error) {
      addResult('Toggle Favorite', false, null, error.message);
    }
    setLoading(false);
  };

  const testGetFavorites = async () => {
    setLoading(true);
    try {
      const result = await favoriteService.getUserFavorites();
      addResult('Get Favorites', true, result);
    } catch (error) {
      addResult('Get Favorites', false, null, error.message);
    }
    setLoading(false);
  };

  if (!isAuthenticated) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Favorite API Test</h2>
        <p>Please login to test favorite APIs</p>
        <a href="/login" style={{ 
          padding: '10px 20px', 
          backgroundColor: '#007bff', 
          color: 'white', 
          textDecoration: 'none', 
          borderRadius: '5px' 
        }}>
          Go to Login
        </a>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Favorite API Test</h2>
      
      <div style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <p><strong>User:</strong> {user?.name} ({user?.email})</p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={testCheckStatus} disabled={loading}>Check Status (Recipe 123)</button>
        <button onClick={testToggle} disabled={loading}>Toggle Favorite (Recipe 123)</button>
        <button onClick={testGetFavorites} disabled={loading}>Get All Favorites</button>
        <button onClick={() => setResults([])}>Clear</button>
      </div>

      {loading && <p>Testing...</p>}

      <div>
        <h3>Results:</h3>
        {results.map((result, index) => (
          <div key={index} style={{
            margin: '10px 0',
            padding: '10px',
            border: result.success ? '2px solid green' : '2px solid red',
            borderRadius: '5px',
            backgroundColor: result.success ? '#d4edda' : '#f8d7da'
          }}>
            <strong>{result.test}</strong> - {result.timestamp}
            <br />
            Status: {result.success ? '✅ Success' : '❌ Error'}
            {result.error && <div style={{ color: 'red' }}>Error: {result.error}</div>}
            {result.data && (
              <pre style={{ fontSize: '12px', backgroundColor: '#f8f9fa', padding: '5px' }}>
                {JSON.stringify(result.data, null, 2)}
              </pre>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavoriteTest;