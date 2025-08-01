<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class RecipeController extends Controller
{
    protected $apiKey;
    protected $baseUrl;

    public function __construct()
    {
        $this->apiKey = config('services.spoonacular.api_key');
        $this->baseUrl = config('services.spoonacular.base_url', 'https://api.spoonacular.com');
    }

    public function searchByIngredients(Request $request)
{
    $ingredientsInput = $request->input('ingredients', []);

    // Đảm bảo $ingredients là mảng
    if (is_string($ingredientsInput)) {
        $ingredientsArray = explode(',', $ingredientsInput);
    } else {
        $ingredientsArray = $ingredientsInput;
    }

    $ingredients = implode(',', $ingredientsArray);

    $params = [
        'ingredients' => $ingredients,
        'ranking' => $request->input('ranking', 2),
        'number' => $request->input('number', 20),
        'ignorePantry' => $request->input('ignorePantry', true),
        'apiKey' => $this->apiKey
    ];

    $response = Http::get("{$this->baseUrl}/recipes/findByIngredients", $params);

    return response()->json($response->json());
}


    public function getRecipeDetails($id)
    {
        $params = [
            'includeNutrition' => true,
            'apiKey' => $this->apiKey
        ];

        $response = Http::get("{$this->baseUrl}/recipes/{$id}/information", $params);

        return response()->json($response->json());
    }

    public function searchRecipes(Request $request)
    {
        $params = $request->all();
        $params['apiKey'] = $this->apiKey;
        $params['addRecipeInformation'] = true;
        $params['fillIngredients'] = true;
        $params['instructionsRequired'] = true;

        $response = Http::get("{$this->baseUrl}/recipes/complexSearch", $params);

        return response()->json($response->json());
    }

    public function findRecipesByNutrients(Request $request)
    {
        $params = $request->all();
        $params['apiKey'] = $this->apiKey;

        $response = Http::get("{$this->baseUrl}/recipes/findByNutrients", $params);

        return response()->json($response->json());
    }

    public function getCuisines()
    {
        return response()->json([
            'American', 'Italian', 'Mexican', 'Chinese', 'Japanese', 
            'Thai', 'Indian', 'French', 'Mediterranean', 'Vietnamese',
            'Korean', 'Greek', 'Spanish', 'German', 'British',
            'Caribbean', 'Middle Eastern', 'African', 'Latin American', 'Scandinavian'
        ]);
    }

    public function getDiets()
    {
        return response()->json([
            'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 
            'Low-Carb', 'Keto', 'Paleo', 'Mediterranean',
            'Pescatarian', 'Low-Fat', 'Low-Sodium', 'High-Protein',
            'Low-Calorie', 'High-Fiber', 'Anti-Inflammatory', 'DASH'
        ]);
    }

    public function testApi()
    {
        try {
            $apiKey = $this->apiKey;
            $baseUrl = $this->baseUrl;

            if (!$apiKey) {
                return response()->json([
                    'error' => 'API key not configured',
                    'config' => [
                        'api_key' => $apiKey ? 'set' : 'not set',
                        'base_url' => $baseUrl
                    ]
                ], 500);
            }

            // Test API call
            $response = Http::get("{$baseUrl}/recipes/findByIngredients", [
                'ingredients' => 'chicken,rice',
                'number' => 5,
                'apiKey' => $apiKey
            ]);

            return response()->json([
                'status' => $response->status(),
                'data' => $response->json(),
                'config' => [
                    'api_key' => $apiKey ? 'set' : 'not set',
                    'base_url' => $baseUrl
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage(),
                'config' => [
                    'api_key' => $this->apiKey ? 'set' : 'not set',
                    'base_url' => $this->baseUrl
                ]
            ], 500);
        }
    }
}
