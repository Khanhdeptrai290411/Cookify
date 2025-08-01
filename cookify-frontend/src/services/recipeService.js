import api from './api1';

class RecipeService {
  // Helper method to normalize response data
  normalizeResponse(response) {
    if (response.success !== undefined) {
      return response;
    }
    return { success: true, data: response };
  }

  // Tìm kiếm công thức theo nguyên liệu
  async searchByIngredients(ingredients, options = {}) {
    try {
      const params = new URLSearchParams({
        ingredients: Array.isArray(ingredients) ? ingredients.join(',') : ingredients,
        ...options
      });
      
      const response = await api.get(`/recipes/ingredients?${params}`);
      
      // Handle different response formats
      if (response.data.success) {
        return response.data;
      } else if (Array.isArray(response.data)) {
        // Direct array response
        return {
          success: true,
          data: {
            recipes: response.data
          }
        };
      } else {
        // Raw response
        return {
          success: true,
          data: response.data
        };
      }
    } catch (error) {
      console.error('Search by ingredients error:', error);
      throw error.response?.data || { message: 'Failed to search recipes by ingredients' };
    }
  }

  // Tìm kiếm công thức theo từ khóa
  async searchRecipes(query, options = {}) {
    try {
      const params = new URLSearchParams({
        query,
        ...options
      });
      
      const response = await api.get(`/recipes/search?${params}`);
      
      // Handle different response formats
      if (response.data.success) {
        return response.data;
      } else if (response.data.results) {
        return {
          success: true,
          data: response.data
        };
      } else {
        return {
          success: true,
          data: response.data
        };
      }
    } catch (error) {
      console.error('Search recipes error:', error);
      throw error.response?.data || { message: 'Failed to search recipes' };
    }
  }

  // Lấy thông tin chi tiết công thức
  async getRecipeDetails(recipeId) {
    try {
      const response = await api.get(`/recipes/${recipeId}`);
      
      if (response.data.success) {
        return response.data;
      } else {
        return {
          success: true,
          data: response.data
        };
      }
    } catch (error) {
      console.error('Get recipe details error:', error);
      throw error.response?.data || { message: 'Failed to get recipe details' };
    }
  }

  // Tìm kiếm công thức theo dinh dưỡng
  async findRecipesByNutrients(nutrients, options = {}) {
    try {
      // nutrients should be an object like { minCalories: 200, maxCalories: 600, maxFat: 20 }
      const params = new URLSearchParams({
        ...nutrients,
        ...options
      });
      
      const response = await api.get(`/recipes/nutrients?${params}`);
      
      if (response.data.success) {
        return response.data;
      } else {
        return {
          success: true,
          data: response.data
        };
      }
    } catch (error) {
      console.error('Find by nutrients error:', error);
      throw error.response?.data || { message: 'Failed to find recipes by nutrients' };
    }
  }

  // Lấy danh sách cuisines
  async getCuisines() {
    try {
      const response = await api.get('/cuisines');
      const data = response.data;
      
      // Handle different response formats
      if (Array.isArray(data)) {
        return data;
      } else if (data && Array.isArray(data.cuisines)) {
        return data.cuisines;
      } else if (data && Array.isArray(data.data)) {
        return data.data;
      } else {
        // Fallback mock data
        return [
          'American', 'Italian', 'Mexican', 'Chinese', 'Japanese', 
          'Thai', 'Indian', 'French', 'Mediterranean', 'Vietnamese'
        ];
      }
    } catch (error) {
      console.error('Error getting cuisines:', error);
      // Return mock data when API fails
      return [
        'American', 'Italian', 'Mexican', 'Chinese', 'Japanese', 
        'Thai', 'Indian', 'French', 'Mediterranean', 'Vietnamese'
      ];
    }
  }

  // Lấy danh sách diets
  async getDiets() {
    try {
      const response = await api.get('/diets');
      const data = response.data;
      
      // Handle different response formats
      if (Array.isArray(data)) {
        return data;
      } else if (data && Array.isArray(data.diets)) {
        return data.diets;
      } else if (data && Array.isArray(data.data)) {
        return data.data;
      } else {
        // Fallback mock data
        return [
          'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 
          'Low-Carb', 'Keto', 'Paleo', 'Mediterranean'
        ];
      }
    } catch (error) {
      console.error('Error getting diets:', error);
      // Return mock data when API fails
      return [
        'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 
        'Low-Carb', 'Keto', 'Paleo', 'Mediterranean'
      ];
    }
  }

  // Test API connection
  async testApi() {
    try {
      const response = await api.get('/test-api');
      return response.data;
    } catch (error) {
      console.error('Test API error:', error);
      throw error.response?.data || { message: 'Health check failed' };
    }
  }

  // Comments API methods
  async getComments(recipeId) {
    try {
      const response = await api.get(`/recipes/${recipeId}/comments`);
      return response.data;
    } catch (error) {
      console.error('Get comments error:', error);
      throw error.response?.data || { message: 'Failed to get comments' };
    }
  }

  async createComment(recipeId, commentData) {
    try {
      const response = await api.post(`/recipes/${recipeId}/comments`, commentData);
      return response.data;
    } catch (error) {
      console.error('Create comment error:', error);
      throw error.response?.data || { message: 'Failed to create comment' };
    }
  }

  async updateComment(commentId, commentData) {
    try {
      const response = await api.put(`/comments/${commentId}`, commentData);
      return response.data;
    } catch (error) {
      console.error('Update comment error:', error);
      throw error.response?.data || { message: 'Failed to update comment' };
    }
  }

  async deleteComment(commentId) {
    try {
      const response = await api.delete(`/comments/${commentId}`);
      return response.data;
    } catch (error) {
      console.error('Delete comment error:', error);
      throw error.response?.data || { message: 'Failed to delete comment' };
    }
  }
}

export default new RecipeService(); 