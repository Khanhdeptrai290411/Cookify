<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use App\Models\Recipe;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;

class FavoriteController extends Controller
{
    /**
     * Get user's favorite recipes
     * GET /favorites
     */
    public function getUserFavorites(Request $request): JsonResponse
    {
        try {
            $user = $request->user();
            
            $favorites = Favorite::where('user_id', $user->id)
                ->with('recipe')
                ->get()
                ->map(function($favorite) {
                    return $favorite->recipe;
                });

            return response()->json([
                'success' => true,
                'message' => 'Favorites retrieved successfully',
                'data' => $favorites
            ]);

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
     * POST /recipes/{recipeId}/favorite
     */
    public function addToFavorites(Request $request, $recipeId): JsonResponse
    {
        try {
            $user = $request->user();
            
            // Check if already favorited
            $existingFavorite = Favorite::where('user_id', $user->id)
                ->where('recipe_id', $recipeId)
                ->first();

            if ($existingFavorite) {
                return response()->json([
                    'success' => false,
                    'message' => 'Recipe is already in favorites'
                ], 409);
            }

            // Check if recipe exists, if not create it
            $recipe = Recipe::find($recipeId);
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

            // Add to favorites
            Favorite::create([
                'user_id' => $user->id,
                'recipe_id' => $recipeId,
                'added_at' => now()
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Recipe added to favorites successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to add recipe to favorites',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove a recipe from favorites
     * DELETE /recipes/{recipeId}/favorite
     */
    public function removeFromFavorites(Request $request, $recipeId): JsonResponse
    {
        try {
            $user = $request->user();
            
            $favorite = Favorite::where('user_id', $user->id)
                ->where('recipe_id', $recipeId)
                ->first();

            if (!$favorite) {
                return response()->json([
                    'success' => false,
                    'message' => 'Recipe is not in favorites'
                ], 404);
            }

            $favorite->delete();

            return response()->json([
                'success' => true,
                'message' => 'Recipe removed from favorites successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to remove recipe from favorites',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Check if a recipe is favorited by the user
     * GET /recipes/{recipeId}/favorite/status
     */
    public function checkFavoriteStatus(Request $request, $recipeId): JsonResponse
    {
        try {
            $user = $request->user();
            
            $isFavorited = Favorite::where('user_id', $user->id)
                ->where('recipe_id', $recipeId)
                ->exists();

            return response()->json([
                'success' => true,
                'is_favorited' => $isFavorited,
                'data' => [
                    'is_favorited' => $isFavorited,
                    'recipe_id' => $recipeId,
                    'user_id' => $user->id
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to check favorite status',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Toggle favorite status (add if not favorited, remove if favorited)
     * POST /recipes/{recipeId}/favorite/toggle
     */
    public function toggleFavorite(Request $request, $recipeId): JsonResponse
    {
        try {
            $user = $request->user();
            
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
                // First ensure recipe exists
                $recipe = Recipe::find($recipeId);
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

                Favorite::create([
                    'user_id' => $user->id,
                    'recipe_id' => $recipeId,
                    'added_at' => now()
                ]);
                
                $message = 'Recipe added to favorites';
                $isFavorited = true;
            }

            return response()->json([
                'success' => true,
                'message' => $message,
                'is_favorited' => $isFavorited,
                'data' => [
                    'is_favorited' => $isFavorited,
                    'recipe_id' => $recipeId,
                    'user_id' => $user->id
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to toggle favorite',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}