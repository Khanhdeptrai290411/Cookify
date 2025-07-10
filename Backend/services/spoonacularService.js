const axios = require('axios');
const config = require('../config/config');

class SpoonacularService {
  constructor() {
    this.apiKey = config.spoonacularApiKey;
    this.baseURL = config.spoonacularBaseUrl;
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 10000
    });
  }

  /**
   * Tìm kiếm công thức dựa trên nguyên liệu
   * @param {Array} ingredients - Danh sách nguyên liệu
   * @param {Object} options - Các tùy chọn tìm kiếm
   * @returns {Promise<Array>} Danh sách công thức
   */
  async searchRecipesByIngredients(ingredients, options = {}) {
    try {
      const {
        number = 20,
        ranking = 2, // 1: maximize used ingredients, 2: minimize missing ingredients
        ignorePantry = true
      } = options;

      const ingredientsString = ingredients.join(',');
      
      const params = {
        apiKey: this.apiKey,
        ingredients: ingredientsString,
        ranking,
        number,
        ignorePantry
      };

      const response = await this.client.get('/recipes/findByIngredients', { params });
      
      // Enrich recipes with additional information
      const enrichedRecipes = await this.enrichRecipes(response.data);
      
      return enrichedRecipes;
    } catch (error) {
      console.error('Error searching recipes by ingredients:', error.message);
      
      // Handle specific error cases
      if (error.response) {
        const { status, data } = error.response;
        
        if (status === 402) {
          throw new Error('API quota exceeded. Please check your Spoonacular API key or upgrade your plan.');
        } else if (status === 401) {
          throw new Error('Invalid API key. Please check your Spoonacular API key.');
        } else if (status === 429) {
          throw new Error('Too many requests. Please try again later.');
        } else if (status >= 500) {
          throw new Error('Spoonacular service is temporarily unavailable. Please try again later.');
        } else {
          throw new Error(`API Error (${status}): ${data?.message || 'Unknown error'}`);
        }
      }
      
      throw new Error('Network error. Please check your internet connection and try again.');
    }
  }

  /**
   * Lấy thông tin chi tiết của công thức
   * @param {number} recipeId - ID của công thức
   * @param {Object} options - Các tùy chọn
   * @returns {Promise<Object>} Thông tin chi tiết công thức
   */
  async getRecipeDetails(recipeId, options = {}) {
    try {
      const {
        includeNutrition = true,
        addWinePairing = false,
        addTasteData = false
      } = options;

      const params = {
        apiKey: this.apiKey,
        includeNutrition,
        addWinePairing,
        addTasteData
      };

      const response = await this.client.get(`/recipes/${recipeId}/information`, { params });
      
      return this.formatRecipeDetails(response.data);
    } catch (error) {
      console.error('Error getting recipe details:', error.message);
      
      // Handle specific error cases
      if (error.response) {
        const { status, data } = error.response;
        
        if (status === 402) {
          throw new Error('API quota exceeded. Please check your Spoonacular API key or upgrade your plan.');
        } else if (status === 401) {
          throw new Error('Invalid API key. Please check your Spoonacular API key.');
        } else if (status === 404) {
          throw new Error('Recipe not found.');
        } else if (status === 429) {
          throw new Error('Too many requests. Please try again later.');
        } else if (status >= 500) {
          throw new Error('Spoonacular service is temporarily unavailable. Please try again later.');
        } else {
          throw new Error(`API Error (${status}): ${data?.message || 'Unknown error'}`);
        }
      }
      
      throw new Error('Network error. Please check your internet connection and try again.');
    }
  }

  /**
   * Tìm kiếm công thức theo từ khóa
   * @param {string} query - Từ khóa tìm kiếm
   * @param {Object} options - Các tùy chọn tìm kiếm
   * @returns {Promise<Array>} Danh sách công thức
   */
  async searchRecipes(query, options = {}) {
    try {
      const {
        cuisine = '',
        diet = '',
        intolerances = '',
        maxReadyTime = 60,
        number = 20,
        offset = 0,
        type = '',
        addRecipeInformation = true,
        fillIngredients = true,
        instructionsRequired = true,
        addRecipeNutrition = true,
        sort = '',
        sortDirection = 'desc'
      } = options;

      const params = {
        apiKey: this.apiKey,
        query,
        number,
        offset,
        addRecipeInformation,
        fillIngredients,
        instructionsRequired,
        addRecipeNutrition
      };

      if (cuisine) params.cuisine = cuisine;
      if (diet) params.diet = diet;
      if (intolerances) params.intolerances = intolerances;
      if (maxReadyTime) params.maxReadyTime = maxReadyTime;
      if (type) params.type = type;
      if (sort) params.sort = sort;
      if (sortDirection) params.sortDirection = sortDirection;

      const response = await this.client.get('/recipes/complexSearch', { params });
      
      return response.data.results.map(recipe => this.formatRecipe(recipe));
    } catch (error) {
      console.error('Error searching recipes:', error.message);
      
      // Handle specific error cases
      if (error.response) {
        const { status, data } = error.response;
        
        if (status === 402) {
          throw new Error('API quota exceeded. Please check your Spoonacular API key or upgrade your plan.');
        } else if (status === 401) {
          throw new Error('Invalid API key. Please check your Spoonacular API key.');
        } else if (status === 429) {
          throw new Error('Too many requests. Please try again later.');
        } else if (status >= 500) {
          throw new Error('Spoonacular service is temporarily unavailable. Please try again later.');
        } else {
          throw new Error(`API Error (${status}): ${data?.message || 'Unknown error'}`);
        }
      }
      
      throw new Error('Network error. Please check your internet connection and try again.');
    }
  }

  /**
   * Lấy danh sách cuisines
   * @returns {Promise<Array>} Danh sách cuisines
   */
  async getCuisines() {
    try {
      // Since there's no direct cuisines endpoint, we'll return common cuisines
      return [
        'African',
        'American',
        'British',
        'Cajun',
        'Caribbean',
        'Chinese',
        'Eastern European',
        'European',
        'French',
        'German',
        'Greek',
        'Indian',
        'Irish',
        'Italian',
        'Japanese',
        'Jewish',
        'Korean',
        'Latin American',
        'Mediterranean',
        'Mexican',
        'Middle Eastern',
        'Nordic',
        'Southern',
        'Spanish',
        'Thai',
        'Vietnamese'
      ];
    } catch (error) {
      console.error('Error getting cuisines:', error.message);
      return [];
    }
  }

  /**
   * Lấy danh sách diets
   * @returns {Promise<Array>} Danh sách diets
   */
  async getDiets() {
    try {
      // Spoonacular doesn't have a direct diets endpoint
      // We'll return common diet types
      return [
        'Gluten Free',
        'Ketogenic',
        'Vegetarian',
        'Lacto-Vegetarian',
        'Ovo-Vegetarian',
        'Vegan',
        'Pescetarian',
        'Paleo',
        'Primal',
        'Low FODMAP',
        'Whole30'
      ];
    } catch (error) {
      console.error('Error getting diets:', error.message);
      return [];
    }
  }

  /**
   * Tìm kiếm công thức theo dinh dưỡng
   * @param {Object} nutrients - Các thông số dinh dưỡng
   * @param {Object} options - Các tùy chọn tìm kiếm
   * @returns {Promise<Array>} Danh sách công thức
   */
  async findRecipesByNutrients(nutrients, options = {}) {
    try {
      const {
        number = 20,
        offset = 0
      } = options;

      const params = {
        apiKey: this.apiKey,
        number,
        offset,
        ...nutrients // e.g., {minProtein: 10, maxCalories: 500}
      };

      const response = await this.client.get('/recipes/findByNutrients', { params });
      
      return response.data.map(recipe => this.formatRecipe(recipe));
    } catch (error) {
      console.error('Error finding recipes by nutrients:', error.message);
      throw new Error('Không thể tìm kiếm công thức theo dinh dưỡng. Vui lòng thử lại sau.');
    }
  }

  /**
   * Enrich recipes với thông tin bổ sung
   * @param {Array} recipes - Danh sách công thức cơ bản
   * @returns {Promise<Array>} Danh sách công thức đã enrich
   */
  async enrichRecipes(recipes) {
    try {
      const enrichedRecipes = await Promise.all(
        recipes.map(async (recipe) => {
          try {
            const details = await this.getRecipeDetails(recipe.id);
            return {
              ...recipe,
              ...details,
              matchedIngredients: recipe.usedIngredients.map(ing => ing.name),
              missedIngredients: recipe.missedIngredients.map(ing => ing.name),
              matchPercentage: Math.round((recipe.usedIngredients.length / (recipe.usedIngredients.length + recipe.missedIngredients.length)) * 100)
            };
          } catch (error) {
            console.error(`Error enriching recipe ${recipe.id}:`, error.message);
            return recipe;
          }
        })
      );

      return enrichedRecipes;
    } catch (error) {
      console.error('Error enriching recipes:', error.message);
      return recipes;
    }
  }

  /**
   * Format thông tin công thức
   * @param {Object} recipe - Thông tin công thức từ API
   * @returns {Object} Thông tin công thức đã format
   */
  formatRecipe(recipe) {
    return {
      id: recipe.id,
      title: recipe.title,
      image: recipe.image,
      readyInMinutes: recipe.readyInMinutes,
      servings: recipe.servings,
      difficulty: this.calculateDifficulty(recipe.readyInMinutes, recipe.analyzedInstructions?.length || 0),
      rating: recipe.spoonacularScore ? (recipe.spoonacularScore / 20).toFixed(1) : 0,
      tags: [
        ...(recipe.cuisines || []),
        ...(recipe.dishTypes || []),
        ...(recipe.diets || [])
      ],
      ingredients: recipe.extendedIngredients?.map(ing => ing.name) || [],
      instructions: recipe.analyzedInstructions?.[0]?.steps?.map(step => step.step) || [],
      nutrition: recipe.nutrition?.nutrients || []
    };
  }

  /**
   * Format thông tin chi tiết công thức
   * @param {Object} recipe - Thông tin chi tiết từ API
   * @returns {Object} Thông tin đã format
   */
  formatRecipeDetails(recipe) {
    return {
      id: recipe.id,
      title: recipe.title,
      image: recipe.image,
      readyInMinutes: recipe.readyInMinutes,
      servings: recipe.servings,
      difficulty: this.calculateDifficulty(recipe.readyInMinutes, recipe.analyzedInstructions?.length || 0),
      rating: recipe.spoonacularScore ? (recipe.spoonacularScore / 20).toFixed(1) : 0,
      tags: [
        ...(recipe.cuisines || []),
        ...(recipe.dishTypes || []),
        ...(recipe.diets || [])
      ],
      ingredients: recipe.extendedIngredients?.map(ing => ({
        name: ing.name,
        amount: ing.amount,
        unit: ing.unit,
        original: ing.original
      })) || [],
      instructions: recipe.analyzedInstructions?.[0]?.steps?.map(step => step.step) || [],
      nutrition: recipe.nutrition?.nutrients || [],
      summary: recipe.summary,
      sourceUrl: recipe.sourceUrl,
      sourceName: recipe.sourceName
    };
  }

  /**
   * Tính độ khó của công thức
   * @param {number} readyInMinutes - Thời gian nấu
   * @param {number} instructionSteps - Số bước hướng dẫn
   * @returns {number} Độ khó (1-5)
   */
  calculateDifficulty(readyInMinutes, instructionSteps) {
    let difficulty = 1;
    
    if (readyInMinutes > 60) difficulty += 1;
    if (readyInMinutes > 120) difficulty += 1;
    if (instructionSteps > 10) difficulty += 1;
    if (instructionSteps > 20) difficulty += 1;
    
    return Math.min(difficulty, 5);
  }
}

module.exports = new SpoonacularService(); 