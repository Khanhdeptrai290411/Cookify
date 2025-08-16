<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\RecipeController;
use App\Http\Controllers\CommentController;
use App\Http\Controllers\FavoriteController;

// Auth routes (không cần authentication)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Recipe routes (không cần authentication)
Route::get('/recipes/ingredients', [RecipeController::class, 'searchByIngredients']);
Route::get('/recipes/search', [RecipeController::class, 'searchRecipes']);
Route::get('/recipes/{id}', [RecipeController::class, 'getRecipeDetails']);
Route::get('/recipes/nutrients', [RecipeController::class, 'findRecipesByNutrients']);
Route::get('/cuisines', [RecipeController::class, 'getCuisines']);
Route::get('/diets', [RecipeController::class, 'getDiets']);

// Comment routes (không cần authentication để đọc)
Route::get('/recipes/{recipeId}/comments', [CommentController::class, 'getComments']);

// Protected routes (cần authentication)
Route::middleware('auth:sanctum')->group(function () {
    // User management
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::put('/me/update', [AuthController::class, 'update']); 
    
    // Comment management (cần authentication để tạo/sửa/xóa)
    Route::post('/recipes/{recipeId}/comments', [CommentController::class, 'store']);
    Route::put('/comments/{commentId}', [CommentController::class, 'update']);
    Route::delete('/comments/{commentId}', [CommentController::class, 'destroy']);
    
    // Favorite management (cần authentication)
    Route::get('/favorites', [FavoriteController::class, 'getUserFavorites']);
    Route::post('/recipes/{recipeId}/favorite', [FavoriteController::class, 'addToFavorites']);
    Route::delete('/recipes/{recipeId}/favorite', [FavoriteController::class, 'removeFromFavorites']);
    Route::get('/recipes/{recipeId}/favorite/status', [FavoriteController::class, 'checkFavoriteStatus']);
    Route::post('/recipes/{recipeId}/favorite/toggle', [FavoriteController::class, 'toggleFavorite']);
});
