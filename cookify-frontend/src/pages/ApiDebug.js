import React, { useState } from 'react';
import recipeService from '../services/recipeService';
import './ApiDebug.css';

const ApiDebug = () => {
  const [testResults, setTestResults] = useState({});
  const [loading, setLoading] = useState(false);
  const [ingredients, setIngredients] = useState('chicken,rice');
  const [searchQuery, setSearchQuery] = useState('chicken');

  const runTest = async (testName, testFunction) => {
    setLoading(true);
    try {
      const result = await testFunction();
      setTestResults(prev => ({
        ...prev,
        [testName]: { success: true, data: result }
      }));
    } catch (error) {
      setTestResults(prev => ({
        ...prev,
        [testName]: { success: false, error: error.message }
      }));
    } finally {
      setLoading(false);
    }
  };

  const testApiConnection = () => runTest('apiConnection', () => recipeService.testApi());
  const testCuisines = () => runTest('cuisines', () => recipeService.getCuisines());
  const testDiets = () => runTest('diets', () => recipeService.getDiets());
  const testSearchRecipes = () => runTest('searchRecipes', () => recipeService.searchRecipes(searchQuery));
  const testSearchByIngredients = () => runTest('searchByIngredients', () => recipeService.searchByIngredients(ingredients.split(',')));
  const testFindByNutrients = () => runTest('findByNutrients', () => recipeService.findRecipesByNutrients({
    minCalories: 200,
    maxCalories: 600,
    maxFat: 20,
    minProtein: 10
  }));
  const testComments = () => runTest('comments', () => recipeService.getComments('635675'));
  const testCreateComment = () => runTest('createComment', () => recipeService.createComment('635675', {
    content: 'Test comment',
    rating: 5
  }));

  const runAllTests = async () => {
    setLoading(true);
    await testApiConnection();
    await testCuisines();
    await testDiets();
    await testSearchRecipes();
    await testSearchByIngredients();
    await testFindByNutrients();
    await testComments();
    await testCreateComment();
    setLoading(false);
  };

  return (
    <div className="api-debug-container">
      <div className="api-debug-card">
        <div className="api-debug-header">
          <h2>API Debug Dashboard</h2>
          <p>Test Laravel API endpoints directly</p>
        </div>

        <div className="api-debug-controls">
          <div className="input-group">
            <label>Ingredients (comma separated):</label>
            <input
              type="text"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="chicken,rice"
            />
          </div>
          
          <div className="input-group">
            <label>Search Query:</label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="chicken"
            />
          </div>

          <div className="button-group">
            <button onClick={runAllTests} disabled={loading} className="btn btn-primary">
              {loading ? 'Running Tests...' : 'Run All Tests'}
            </button>
            <button onClick={testApiConnection} disabled={loading} className="btn btn-secondary">
              Test API Connection
            </button>
            <button onClick={testSearchByIngredients} disabled={loading} className="btn btn-secondary">
              Test Search by Ingredients
            </button>
            <button onClick={testFindByNutrients} disabled={loading} className="btn btn-secondary">
              Test Find by Nutrients
            </button>
            <button onClick={testComments} disabled={loading} className="btn btn-secondary">
              Test Comments
            </button>
            <button onClick={testCreateComment} disabled={loading} className="btn btn-secondary">
              Test Create Comment
            </button>
          </div>
        </div>

        <div className="api-debug-results">
          <h3>Test Results</h3>
          
          {Object.entries(testResults).map(([testName, result]) => (
            <div key={testName} className={`test-result ${result.success ? 'success' : 'error'}`}>
              <div className="test-header">
                <h4>{testName}</h4>
                <span className={`status ${result.success ? 'success' : 'error'}`}>
                  {result.success ? '✅ PASS' : '❌ FAIL'}
                </span>
              </div>
              
              {result.success ? (
                <details>
                  <summary>View Data</summary>
                  <pre>{JSON.stringify(result.data, null, 2)}</pre>
                </details>
              ) : (
                <div className="error-message">
                  <strong>Error:</strong> {result.error}
                </div>
              )}
            </div>
          ))}

          {Object.keys(testResults).length === 0 && (
            <p className="no-results">No test results yet. Run a test to see results.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApiDebug; 