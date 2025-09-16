import api from './api1';

class FavoriteService {
  
  async addToFavorites(recipeId, recipeData = {}) {
    try {
      const response = await api.post(`/recipes/${recipeId}/favorite`, recipeData);
      return response.data;
    } catch (error) {
      console.error('Error adding to favorites:', error);
      throw new Error(error.response?.data?.message || 'Failed to add to favorites');
    }
  }

  async removeFromFavorites(recipeId) {
    try {
      const response = await api.delete(`/recipes/${recipeId}/favorite`);
      return response.data;
    } catch (error) {
      console.error('Error removing from favorites:', error);
      throw new Error(error.response?.data?.message || 'Failed to remove from favorites');
    }
  }

  async toggleFavorite(recipeId, recipeData = {}) {
    try {
      const response = await api.post(`/recipes/${recipeId}/favorite/toggle`, recipeData);
      return response.data;
    } catch (error) {
      console.error('Error toggling favorite:', error);
      throw new Error(error.response?.data?.message || 'Failed to toggle favorite');
    }
  }

  async checkFavoriteStatus(recipeId) {
    try {
      const response = await api.get(`/recipes/${recipeId}/favorite/status`);
      return response.data;
    } catch (error) {
      console.error('Error checking favorite status:', error);
      console.error('Error details:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw new Error(error.response?.data?.message || error.message || 'Failed to check favorite status');
    }
  }

  async getUserFavorites() {
    try {
      const response = await api.get('/favorites');
      return response.data;
    } catch (error) {
      console.error('Error getting favorites:', error);
      throw new Error(error.response?.data?.message || 'Failed to get favorites');
    }
  }
}

export default new FavoriteService();
