const API_BASE_URL = 'http://localhost:8000/api';

class FavoriteService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  getAuthToken() {
    return localStorage.getItem('token');
  }

  getAuthHeaders() {
    const token = this.getAuthToken();
    return {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : '',
    };
  }

  async addToFavorites(recipeId, recipeData = {}) {
    try {
      const response = await fetch(`${this.baseURL}/recipes/${recipeId}/favorite`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(recipeData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to add to favorites');
      }

      return await response.json();
    } catch (error) {
      console.error('Error adding to favorites:', error);
      throw error;
    }
  }

  async removeFromFavorites(recipeId) {
    try {
      const response = await fetch(`${this.baseURL}/recipes/${recipeId}/favorite`, {
        method: 'DELETE',
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to remove from favorites');
      }

      return await response.json();
    } catch (error) {
      console.error('Error removing from favorites:', error);
      throw error;
    }
  }

  async toggleFavorite(recipeId, recipeData = {}) {
    try {
      const response = await fetch(`${this.baseURL}/recipes/${recipeId}/favorite/toggle`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(recipeData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to toggle favorite');
      }

      return await response.json();
    } catch (error) {
      console.error('Error toggling favorite:', error);
      throw error;
    }
  }

  async checkFavoriteStatus(recipeId) {
    try {
      const response = await fetch(`${this.baseURL}/recipes/${recipeId}/favorite/status`, {
        method: 'GET',
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to check favorite status');
      }

      return await response.json();
    } catch (error) {
      console.error('Error checking favorite status:', error);
      throw error;
    }
  }

  async getUserFavorites() {
    try {
      const response = await fetch(`${this.baseURL}/favorites`, {
        method: 'GET',
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to get favorites');
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting favorites:', error);
      throw error;
    }
  }
}

export default new FavoriteService(); 