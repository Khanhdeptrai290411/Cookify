const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Có lỗi xảy ra');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Tìm kiếm công thức theo nguyên liệu
  async searchRecipesByIngredients(ingredients, options = {}) {
    return this.request('/recipes/search-by-ingredients', {
      method: 'POST',
      body: JSON.stringify({
        ingredients,
        ...options
      }),
    });
  }

  // Tìm kiếm công thức theo từ khóa
  async searchRecipes(query, options = {}) {
    const params = new URLSearchParams({
      query,
      ...options
    });
    
    return this.request(`/recipes/search?${params}`);
  }

  // Lấy thông tin chi tiết công thức
  async getRecipeDetails(recipeId) {
    return this.request(`/recipes/${recipeId}`);
  }

  // Lấy danh sách cuisines
  async getCuisines() {
    return this.request('/recipes/cuisines');
  }

  // Lấy danh sách diets
  async getDiets() {
    return this.request('/recipes/diets');
  }

  // Tìm kiếm công thức theo dinh dưỡng
  async findRecipesByNutrients(nutrients, options = {}) {
    return this.request('/recipes/find-by-nutrients', {
      method: 'POST',
      body: JSON.stringify({
        nutrients,
        ...options
      }),
    });
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }

  // Test Spoonacular API key
  async testApiKey() {
    return this.request('/recipes/test-api-key');
  }
}

export default new ApiService(); 