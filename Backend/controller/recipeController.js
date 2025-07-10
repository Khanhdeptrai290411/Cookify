const spoonacularService = require('../services/spoonacularService');

class RecipeController {
  /**
   * Tìm kiếm công thức theo nguyên liệu
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async searchByIngredients(req, res) {
    try {
      const { ingredients, maxReadyTime, diet, cuisine, intolerances, number, ranking } = req.body;

      // Validate required fields
      if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Danh sách nguyên liệu không được để trống'
        });
      }

      // Validate ingredients array
      if (ingredients.length > 10) {
        return res.status(400).json({
          success: false,
          message: 'Tối đa 10 nguyên liệu được phép tìm kiếm'
        });
      }

      const options = {
        maxReadyTime: parseInt(maxReadyTime) || 60,
        diet: diet || '',
        cuisine: cuisine || '',
        intolerances: intolerances || '',
        number: parseInt(number) || 20,
        ranking: parseInt(ranking) || 2
      };

      const recipes = await spoonacularService.searchRecipesByIngredients(ingredients, options);

      res.json({
        success: true,
        data: {
          recipes,
          total: recipes.length,
          searchParams: {
            ingredients,
            ...options
          }
        }
      });

    } catch (error) {
      console.error('Recipe search error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Có lỗi xảy ra khi tìm kiếm công thức'
      });
    }
  }

  /**
   * Lấy thông tin chi tiết công thức
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async getRecipeDetails(req, res) {
    try {
      const { recipeId } = req.params;

      if (!recipeId || isNaN(recipeId)) {
        return res.status(400).json({
          success: false,
          message: 'ID công thức không hợp lệ'
        });
      }

      const recipe = await spoonacularService.getRecipeDetails(parseInt(recipeId));

      res.json({
        success: true,
        data: recipe
      });

    } catch (error) {
      console.error('Get recipe details error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Có lỗi xảy ra khi lấy thông tin công thức'
      });
    }
  }

  /**
   * Tìm kiếm công thức theo từ khóa
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async searchRecipes(req, res) {
    try {
      const { 
        query, 
        cuisine, 
        diet, 
        intolerances, 
        maxReadyTime, 
        number, 
        offset 
      } = req.query;

      if (!query || query.trim().length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Từ khóa tìm kiếm không được để trống'
        });
      }

      const options = {
        cuisine: cuisine || '',
        diet: diet || '',
        intolerances: intolerances || '',
        maxReadyTime: parseInt(maxReadyTime) || 60,
        number: parseInt(number) || 20,
        offset: parseInt(offset) || 0
      };

      const recipes = await spoonacularService.searchRecipes(query, options);

      res.json({
        success: true,
        data: {
          recipes,
          total: recipes.length,
          searchParams: {
            query,
            ...options
          }
        }
      });

    } catch (error) {
      console.error('Recipe search error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Có lỗi xảy ra khi tìm kiếm công thức'
      });
    }
  }

  /**
   * Lấy danh sách cuisines
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async getCuisines(req, res) {
    try {
      const cuisines = await spoonacularService.getCuisines();

      res.json({
        success: true,
        data: cuisines
      });

    } catch (error) {
      console.error('Get cuisines error:', error);
      res.status(500).json({
        success: false,
        message: 'Có lỗi xảy ra khi lấy danh sách ẩm thực'
      });
    }
  }

  /**
   * Lấy danh sách diets
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async getDiets(req, res) {
    try {
      const diets = await spoonacularService.getDiets();

      res.json({
        success: true,
        data: diets
      });

    } catch (error) {
      console.error('Get diets error:', error);
      res.status(500).json({
        success: false,
        message: 'Có lỗi xảy ra khi lấy danh sách chế độ ăn'
      });
    }
  }

  /**
   * Tìm kiếm công thức theo dinh dưỡng
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async findRecipesByNutrients(req, res) {
    try {
      const { nutrients, ...options } = req.body;
      
      if (!nutrients || Object.keys(nutrients).length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Vui lòng cung cấp thông số dinh dưỡng'
        });
      }

      const recipes = await spoonacularService.findRecipesByNutrients(nutrients, options);
      
      res.json({
        success: true,
        data: {
          recipes,
          total: recipes.length
        }
      });
    } catch (error) {
      console.error('Error in findRecipesByNutrients:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Có lỗi xảy ra khi tìm kiếm công thức theo dinh dưỡng'
      });
    }
  }

  /**
   * Health check endpoint
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async healthCheck(req, res) {
    res.json({
      success: true,
      message: 'Cookify API is running',
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    });
  }

  /**
   * Test Spoonacular API key
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async testApiKey(req, res) {
    try {
      // Try a simple search to test the API key
      const testQuery = 'chicken';
      const results = await spoonacularService.searchRecipes(testQuery, { number: 1 });
      
      res.json({
        success: true,
        message: 'Spoonacular API key is working',
        testResults: results.length,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('API key test failed:', error.message);
      res.status(500).json({
        success: false,
        message: error.message,
        timestamp: new Date().toISOString()
      });
    }
  }
}

module.exports = new RecipeController(); 