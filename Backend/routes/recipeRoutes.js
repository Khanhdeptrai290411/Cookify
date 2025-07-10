const express = require('express');
const recipeController = require('../controller/recipeController');

const router = express.Router();

/**
 * @route   POST /api/recipes/search-by-ingredients
 * @desc    Tìm kiếm công thức theo nguyên liệu
 * @access  Public
 */
router.post('/search-by-ingredients', recipeController.searchByIngredients);

/**
 * @route   GET /api/recipes/search
 * @desc    Tìm kiếm công thức theo từ khóa
 * @access  Public
 */
router.get('/search', recipeController.searchRecipes);

/**
 * @route   POST /api/recipes/find-by-nutrients
 * @desc    Tìm kiếm công thức theo dinh dưỡng
 * @access  Public
 */
router.post('/find-by-nutrients', recipeController.findRecipesByNutrients);

/**
 * @route   GET /api/recipes/cuisines
 * @desc    Lấy danh sách ẩm thực
 * @access  Public
 */
router.get('/cuisines', recipeController.getCuisines);

/**
 * @route   GET /api/recipes/diets
 * @desc    Lấy danh sách chế độ ăn
 * @access  Public
 */
router.get('/diets', recipeController.getDiets);

/**
 * @route   GET /api/recipes/test-api-key
 * @desc    Test Spoonacular API key
 * @access  Public
 */
router.get('/test-api-key', recipeController.testApiKey);

/**
 * @route   GET /api/recipes/:recipeId
 * @desc    Lấy thông tin chi tiết công thức
 * @access  Public
 */
router.get('/:recipeId', recipeController.getRecipeDetails);

module.exports = router; 