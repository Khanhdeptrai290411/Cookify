<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use App\Models\Recipe;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;

class FavoriteController extends Controller
{
    /**
     * Get user's favorite recipes
     * 
     * @param Request $request
     * @return JsonResponse
     */
    public function getUserFavorites(Request $request): JsonResponse
    {
        try {
            $user = $request->user();
            
            // Lấy favorites với thông tin đầy đủ của recipe
            $favorites = Favorite::where('user_id', $user->id)
                ->with('recipe')
                ->get()
                ->map(function($favorite) {
                    return $favorite->recipe;
                });

            Log::info('User favorites retrieved successfully', [
                'user_id' => $user->id, 
                'count' => $favorites->count()
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Favorites retrieved successfully',
                'data' => $favorites
            ], 200);

        } catch (\Exception $e) {
            Log::error('Error retrieving user favorites', [
                'user_id' => $request->user()->id ?? 'unknown',
                'error' => $e->getMessage()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve favorites',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Add a recipe to favorites
     * 
     * @param Request $request
     * @param int $recipeId
     * @return JsonResponse
     */
    public function addToFavorites(Request $request, $recipeId): JsonResponse
    {
        try {
            $user = $request->user();
            
            // Validate recipe ID
            $validator = Validator::make(['recipe_id' => $recipeId], [
                'recipe_id' => 'required|integer|min:1'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Invalid recipe ID',
                    'errors' => $validator->errors()
                ], 422);
            }

            // Check if recipe exists in local database
            $recipe = Recipe::find($recipeId);
            
            // If recipe doesn't exist, create it with data from request
            if (!$recipe) {
                $recipeData = $request->all();
                
                $recipe = Recipe::create([
                    'id' => $recipeId,
                    'title' => $recipeData['title'] ?? 'Recipe ' . $recipeId,
                    'cook_time' => $recipeData['readyInMinutes'] ?? 30,
                    'servings' => $recipeData['servings'] ?? 4,
                    'diet_type' => $recipeData['diet'] ?? 'Unknown',
                    'image_url' => $recipeData['image'] ?? ''
                ]);
            }

            // Check if already favorited
            $existingFavorite = Favorite::where('user_id', $user->id)
                ->where('recipe_id', $recipeId)
                ->first();

            if ($existingFavorite) {
                return response()->json([
                    'success' => false,
                    'message' => 'Recipe already in favorites'
                ], 409);
            }

            // Add to favorites
            $favorite = Favorite::create([
                'user_id' => $user->id,
                'recipe_id' => $recipeId,
                'added_at' => now()
            ]);

            Log::info('Recipe added to favorites successfully', [
                'user_id' => $user->id,
                'recipe_id' => $recipeId,
                'favorite_id' => $favorite->id
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Recipe added to favorites successfully',
                'data' => $recipe
            ], 201);

        } catch (\Exception $e) {
            Log::error('Error adding recipe to favorites', [
                'user_id' => $request->user()->id ?? 'unknown',
                'recipe_id' => $recipeId,
                'error' => $e->getMessage()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Failed to add recipe to favorites',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove a recipe from favorites
     * 
     * @param Request $request
     * @param int $recipeId
     * @return JsonResponse
     */
    public function removeFromFavorites(Request $request, $recipeId): JsonResponse
    {
        try {
            $user = $request->user();
            
            // Validate recipe ID
            $validator = Validator::make(['recipe_id' => $recipeId], [
                'recipe_id' => 'required|integer|min:1'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Invalid recipe ID',
                    'errors' => $validator->errors()
                ], 422);
            }

            $favorite = Favorite::where('user_id', $user->id)
                ->where('recipe_id', $recipeId)
                ->first();

            if (!$favorite) {
                return response()->json([
                    'success' => false,
                    'message' => 'Recipe not in favorites'
                ], 404);
            }

            $favorite->delete();

            Log::info('Recipe removed from favorites successfully', [
                'user_id' => $user->id,
                'recipe_id' => $recipeId
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Recipe removed from favorites successfully'
            ], 200);

        } catch (\Exception $e) {
            Log::error('Error removing recipe from favorites', [
                'user_id' => $request->user()->id ?? 'unknown',
                'recipe_id' => $recipeId,
                'error' => $e->getMessage()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Failed to remove recipe from favorites',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Check if a recipe is favorited by the user
     * 
     * @param Request $request
     * @param int $recipeId
     * @return JsonResponse
     */
    public function checkFavoriteStatus(Request $request, $recipeId): JsonResponse
    {
        try {
            $user = $request->user();
            
            // Validate recipe ID
            $validator = Validator::make(['recipe_id' => $recipeId], [
                'recipe_id' => 'required|integer|min:1'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Invalid recipe ID',
                    'errors' => $validator->errors()
                ], 422);
            }

            $isFavorited = Favorite::where('user_id', $user->id)
                ->where('recipe_id', $recipeId)
                ->exists();

            return response()->json([
                'success' => true,
                'message' => 'Favorite status checked successfully',
                'data' => [
                    'recipe_id' => $recipeId,
                    'is_favorited' => $isFavorited
                ]
            ], 200);

        } catch (\Exception $e) {
            Log::error('Error checking favorite status', [
                'user_id' => $request->user()->id ?? 'unknown',
                'recipe_id' => $recipeId,
                'error' => $e->getMessage()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Failed to check favorite status',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Toggle favorite status (add if not favorited, remove if favorited)
     * 
     * @param Request $request
     * @param int $recipeId
     * @return JsonResponse
     */
    public function toggleFavorite(Request $request, $recipeId): JsonResponse
    {
        try {
            $user = $request->user();
            
            // Validate recipe ID
            $validator = Validator::make(['recipe_id' => $recipeId], [
                'recipe_id' => 'required|integer|min:1'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Invalid recipe ID',
                    'errors' => $validator->errors()
                ], 422);
            }

            // Check if recipe exists in local database
            $recipe = Recipe::find($recipeId);
            
            // If recipe doesn't exist, create it with data from request
            if (!$recipe) {
                $recipeData = $request->all();
                
                $recipe = Recipe::create([
                    'id' => $recipeId,
                    'title' => $recipeData['title'] ?? 'Recipe ' . $recipeId,
                    'cook_time' => $recipeData['readyInMinutes'] ?? 30,
                    'servings' => $recipeData['servings'] ?? 4,
                    'diet_type' => $recipeData['diet'] ?? 'Unknown',
                    'image_url' => $recipeData['image'] ?? ''
                ]);
            }

            $favorite = Favorite::where('user_id', $user->id)
                ->where('recipe_id', $recipeId)
                ->first();

            if ($favorite) {
                // Remove from favorites
                $favorite->delete();
                $message = 'Recipe removed from favorites';
                $isFavorited = false;
            } else {
                // Add to favorites
                Favorite::create([
                    'user_id' => $user->id,
                    'recipe_id' => $recipeId,
                    'added_at' => now()
                ]);
                $message = 'Recipe added to favorites';
                $isFavorited = true;
            }

            Log::info('Recipe favorite status toggled successfully', [
                'user_id' => $user->id,
                'recipe_id' => $recipeId,
                'is_favorited' => $isFavorited
            ]);

            return response()->json([
                'success' => true,
                'message' => $message,
                'data' => [
                    'recipe_id' => $recipeId,
                    'is_favorited' => $isFavorited,
                    'recipe' => $recipe
                ]
            ], 200);

        } catch (\Exception $e) {
            Log::error('Error toggling favorite status', [
                'user_id' => $request->user()->id ?? 'unknown',
                'recipe_id' => $recipeId,
                'error' => $e->getMessage()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Failed to toggle favorite status',
                'error' => $e->getMessage()
            ], 500);
        }
    }
} 