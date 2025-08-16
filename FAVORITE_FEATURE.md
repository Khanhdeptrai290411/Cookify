# Tính năng Favorite - Hướng dẫn sử dụng

## Tổng quan
Tính năng Favorite cho phép người dùng lưu các món ăn yêu thích vào danh sách riêng để xem lại sau.

## Backend API Endpoints

### 1. Thêm món ăn vào favorites
```
POST /api/recipes/{recipeId}/favorite
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Recipe added to favorites successfully"
}
```

### 2. Xóa món ăn khỏi favorites
```
DELETE /api/recipes/{recipeId}/favorite
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Recipe removed from favorites successfully"
}
```

### 3. Toggle favorite status (thêm/xóa)
```
POST /api/recipes/{recipeId}/favorite/toggle
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Recipe added to favorites",
  "is_favorited": true
}
```

### 4. Kiểm tra trạng thái favorite
```
GET /api/recipes/{recipeId}/favorite/status
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "is_favorited": true
}
```

### 5. Lấy danh sách favorites của user
```
GET /api/favorites
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Recipe Name",
      "image": "image_url",
      // ... other recipe properties
    }
  ]
}
```

## Frontend Components

### 1. RecipeCard Component
- Hiển thị icon trái tim để toggle favorite
- Tự động kiểm tra trạng thái favorite khi load
- Hiển thị loading state khi đang xử lý
- Yêu cầu đăng nhập để sử dụng

### 2. Favorites Page
- Hiển thị danh sách tất cả món ăn yêu thích
- Responsive design
- Loading và error states
- Empty state khi chưa có favorites

### 3. FavoriteService
- Xử lý tất cả API calls liên quan đến favorite
- Tự động thêm authentication headers
- Error handling

## Database Schema

### Bảng `favorites`
```sql
CREATE TABLE favorites (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    recipe_id BIGINT NOT NULL,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE
);
```

## Models

### User Model
```php
public function favorites()
{
    return $this->belongsToMany(Recipe::class, 'favorites', 'user_id', 'recipe_id');
}

public function favoriteRecords()
{
    return $this->hasMany(Favorite::class);
}
```

### Recipe Model
```php
public function favoritedBy()
{
    return $this->belongsToMany(User::class, 'favorites', 'recipe_id', 'user_id');
}

public function isFavoritedBy($userId)
{
    return $this->favoritedBy()->where('user_id', $userId)->exists();
}
```

## Cách sử dụng

### 1. Thêm món ăn vào favorites
- Nhấn vào icon trái tim trên RecipeCard
- Nếu chưa đăng nhập, sẽ hiển thị thông báo yêu cầu đăng nhập
- Icon sẽ chuyển từ trắng sang đỏ khi đã thêm vào favorites

### 2. Xem danh sách favorites
- Truy cập trang "Favorites" từ navigation menu
- Xem tất cả món ăn đã lưu
- Có thể click vào món ăn để xem chi tiết

### 3. Xóa khỏi favorites
- Nhấn lại vào icon trái tim đã được active
- Hoặc sử dụng toggle function để tự động thêm/xóa

## Tính năng bảo mật
- Tất cả API endpoints yêu cầu authentication
- Sử dụng Laravel Sanctum cho token-based authentication
- Kiểm tra quyền truy cập trước khi thực hiện thao tác

## Error Handling
- Hiển thị thông báo lỗi khi API call thất bại
- Graceful fallback khi không có internet
- Loading states để tránh double-click

## Responsive Design
- Hoạt động tốt trên desktop và mobile
- Touch-friendly buttons
- Adaptive layout cho các kích thước màn hình khác nhau 