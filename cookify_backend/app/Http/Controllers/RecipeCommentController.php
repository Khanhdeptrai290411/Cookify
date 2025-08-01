<?php

// app/Http/Controllers/RecipeCommentController.php
namespace App\Http\Controllers;

use App\Models\Comment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class RecipeCommentController extends Controller
{
    public function index($recipeId)
    {
        $comments = Comment::where('recipe_id', $recipeId)
            ->with('user:id,name') // nếu có quan hệ với user
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json(['success' => true, 'data' => $comments]);
    }

    public function store(Request $request, $recipeId)
    {
        $request->validate([
            'content' => 'required|string|max:1000',
        ]);

        $comment = Comment::create([
            'user_id' => Auth::id(),
            'recipe_id' => $recipeId,
            'content' => $request->content,
        ]);

        return response()->json(['success' => true, 'data' => $comment], 201);
    }

    public function destroy($commentId)
    {
        $comment = Comment::findOrFail($commentId);

        if ($comment->user_id !== Auth::id()) {
            return response()->json(['success' => false, 'message' => 'Unauthorized'], 403);
        }

        $comment->delete();

        return response()->json(['success' => true, 'message' => 'Comment deleted']);
    }
    public function update(Request $request, $commentId)
{
    $request->validate([
        'content' => 'required|string|max:1000',
    ]);

    $comment = Comment::findOrFail($commentId);

    if ($comment->user_id !== Auth::id()) {
        return response()->json(['success' => false, 'message' => 'Unauthorized'], 403);
    }

    $comment->content = $request->content;
    $comment->save();

    return response()->json(['success' => true, 'data' => $comment]);
}

}

