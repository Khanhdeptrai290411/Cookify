<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Favorite extends Model
{
    use HasFactory;

    protected $table = 'favorites';
    
    // Tắt timestamps vì bảng không có created_at và updated_at
    public $timestamps = false;

    protected $fillable = [
        'user_id',
        'recipe_id',
        'added_at'
    ];

    protected $casts = [
        'added_at' => 'datetime'
    ];

    /**
     * Get the user who favorited
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the recipe that was favorited
     */
    public function recipe()
    {
        return $this->belongsTo(Recipe::class);
    }
}
