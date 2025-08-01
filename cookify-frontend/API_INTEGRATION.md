# Laravel API Integration Guide

## Overview
Frontend đã được cập nhật để sử dụng Laravel backend API thay vì Node.js backend cũ.

## API Endpoints

### Authentication APIs
- `POST /api/register` - Đăng ký user mới
- `POST /api/login` - Đăng nhập
- `POST /api/logout` - Đăng xuất
- `GET /api/me` - Lấy thông tin user hiện tại
- `PUT /api/me/update` - Cập nhật thông tin user

### Recipe APIs
- `GET /api/recipes/ingredients` - Tìm kiếm công thức theo nguyên liệu
- `GET /api/recipes/search` - Tìm kiếm công thức theo từ khóa
- `GET /api/recipes/{id}` - Lấy chi tiết công thức
- `GET /api/recipes/nutrients` - Tìm kiếm công thức theo dinh dưỡng
- `GET /api/cuisines` - Lấy danh sách cuisines
- `GET /api/diets` - Lấy danh sách diets

## Services

### AuthService (`src/services/authService.js`)
Xử lý tất cả authentication operations:
- `register(userData)` - Đăng ký
- `login(credentials)` - Đăng nhập
- `logout()` - Đăng xuất
- `getProfile()` - Lấy profile
- `updateUser(userData)` - Cập nhật user

### RecipeService (`src/services/recipeService.js`)
Xử lý tất cả recipe operations:
- `searchByIngredients(ingredients, options)` - Tìm theo nguyên liệu
- `searchRecipes(query, options)` - Tìm theo từ khóa
- `getRecipeDetails(recipeId)` - Lấy chi tiết công thức
- `findRecipesByNutrients(nutrients, options)` - Tìm theo dinh dưỡng
- `getCuisines()` - Lấy cuisines
- `getDiets()` - Lấy diets

## Components Updated

### Pages
- `Home.js` - Sử dụng recipeService
- `Recipes.js` - Sử dụng recipeService cho search và filters
- `RecipeDetail.js` - Sử dụng recipeService cho chi tiết công thức
- `ApiTest.js` - Thêm test cho recipe APIs

### Context
- `AuthContext.js` - Quản lý authentication state
- Tất cả components sử dụng `useAuth()` hook

## Configuration

### API Base URL
- Laravel backend: `http://localhost:8000/api`
- Cấu hình trong `src/services/api1.js`

### Token Management
- Tự động attach token vào headers qua axios interceptor
- Token được lưu trong localStorage
- AuthContext quản lý user state

## Testing

### API Test Page
Truy cập `/api-test` để test:
- Authentication APIs
- Recipe APIs
- Health check

### Manual Testing
1. Đăng ký/đăng nhập user
2. Test search recipes
3. Test recipe details
4. Test filters và cuisines/diets

## Migration Notes

### Changes Made
1. **API Base URL**: Từ `localhost:5000` → `localhost:8000`
2. **Service Structure**: Tách riêng AuthService và RecipeService
3. **Error Handling**: Cải thiện error handling cho Laravel responses
4. **Token Management**: Sử dụng Laravel Sanctum tokens

### Backward Compatibility
- Các components vẫn giữ nguyên interface
- Chỉ thay đổi service layer
- AuthContext cung cấp consistent API

## Troubleshooting

### Common Issues
1. **CORS Error**: Đảm bảo Laravel backend có CORS config
2. **Token Issues**: Kiểm tra Sanctum setup trong Laravel
3. **API 404**: Kiểm tra routes trong `routes/api.php`

### Debug Steps
1. Kiểm tra Laravel server đang chạy
2. Test API endpoints trực tiếp
3. Kiểm tra browser console cho errors
4. Sử dụng API Test page để debug

## Future Enhancements
- Add caching cho recipe data
- Implement pagination
- Add offline support
- Real-time updates 