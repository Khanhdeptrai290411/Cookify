import React, { useState } from 'react';
import apiService from '../services/api';
import './ApiTest.css';

const ApiTest = () => {
  const [testResults, setTestResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const testApiKey = async () => {
    setLoading(true);
    setError(null);
    setTestResults(null);

    try {
      const result = await apiService.testApiKey();
      setTestResults(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const testHealthCheck = async () => {
    setLoading(true);
    setError(null);
    setTestResults(null);

    try {
      const result = await apiService.healthCheck();
      setTestResults(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="api-test-page">
      <div className="container">
        <h1>API Test Page</h1>
        <p>Use this page to test your API connections and diagnose issues.</p>

        <div className="test-buttons">
          <button 
            onClick={testHealthCheck} 
            disabled={loading}
            className="test-btn health-btn"
          >
            {loading ? 'Testing...' : 'Test Backend Health'}
          </button>

          <button 
            onClick={testApiKey} 
            disabled={loading}
            className="test-btn api-btn"
          >
            {loading ? 'Testing...' : 'Test Spoonacular API Key'}
          </button>
        </div>

        {error && (
          <div className="error-message">
            <h3>❌ Error:</h3>
            <p>{error}</p>
            <div className="error-help">
              <h4>Common Solutions:</h4>
              <ul>
                <li><strong>402 Error:</strong> Your Spoonacular API key has reached its quota limit. Get a new API key from <a href="https://spoonacular.com/food-api" target="_blank" rel="noopener noreferrer">Spoonacular</a>.</li>
                <li><strong>401 Error:</strong> Invalid API key. Check your .env file and make sure SPOONACULAR_API_KEY is set correctly.</li>
                <li><strong>Network Error:</strong> Make sure your backend server is running on port 5000.</li>
              </ul>
            </div>
          </div>
        )}

        {testResults && (
          <div className="test-results">
            <h3>✅ Test Results:</h3>
            <pre>{JSON.stringify(testResults, null, 2)}</pre>
          </div>
        )}

        <div className="api-info">
          <h3>API Information:</h3>
          <ul>
            <li><strong>Backend URL:</strong> http://localhost:5000</li>
            <li><strong>Frontend URL:</strong> http://localhost:3000</li>
            <li><strong>Spoonacular API:</strong> https://api.spoonacular.com</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ApiTest; 