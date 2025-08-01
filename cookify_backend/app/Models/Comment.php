<?php

// app/Models/Comment.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Comment extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'recipe_id',
        'content',
        'rating'
    ];

    protected $casts = [
        'rating' => 'integer'
    ];

    // Relationship với User
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Validation rules
    public static $rules = [
        'content' => 'required|string|max:1000',
        'rating' => 'required|integer|min:1|max:5'
    ];
}
