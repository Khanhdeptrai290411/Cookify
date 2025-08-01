<?php
use App\Http\Controllers\AuthController;
use App\Http\Controllers\RecipeController;
use App\Http\Controllers\CommentController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::put('/me/update', [AuthController::class, 'update']); 
});

// Debug route to test API
Route::get('/test-api', [RecipeController::class, 'testApi']);

Route::get('/recipes/ingredients', [RecipeController::class, 'searchByIngredients']);
Route::get('/recipes/search', [RecipeController::class, 'searchRecipes']);
Route::get('/recipes/{id}', [RecipeController::class, 'getRecipeDetails']);
Route::get('/recipes/nutrients', [RecipeController::class, 'findRecipesByNutrients']);
Route::get('/cuisines', [RecipeController::class, 'getCuisines']);
Route::get('/diets', [RecipeController::class, 'getDiets']);

// Comment routes
Route::get('/recipes/{recipeId}/comments', [CommentController::class, 'getComments']);
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/recipes/{recipeId}/comments', [CommentController::class, 'store']);
    Route::put('/comments/{commentId}', [CommentController::class, 'update']);
    Route::delete('/comments/{commentId}', [CommentController::class, 'destroy']);
});
// Route::middleware('auth:sanctum')->group(function () {
//     Route::get('/recipes/{recipeId}/comments', [RecipeCommentController::class, 'index']);
//     Route::post('/recipes/{recipeId}/comments', [RecipeCommentController::class, 'store']);
//     Route::delete('/comments/{commentId}', [RecipeCommentController::class, 'destroy']);
//     Route::put('/comments/{commentId}', [RecipeCommentController::class, 'update']);

// });
