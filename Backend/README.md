# 🍳 Cookify Backend API

Backend API cho ứng dụng Cookify - nền tảng gợi ý món ăn từ nguyên liệu sẵn có.

## 🚀 Tính năng

- Tìm kiếm công thức theo nguyên liệu
- Lấy thông tin chi tiết công thức
- Tìm kiếm công thức theo từ khóa
- Lọc theo chế độ ăn, ẩm thực, thời gian nấu
- Rate limiting và bảo mật
- Tích hợp Spoonacular API

## 📋 Yêu cầu hệ thống

- Node.js >= 14.0.0
- npm hoặc yarn
- Spoonacular API key

## 🛠️ Cài đặt

1. **Clone repository và cài đặt dependencies:**
```bash
cd Backend
npm install
```

2. **Tạo file .env:**
```bash
# Server Configuration
PORT=5000
NODE_ENV=development

# Spoonacular API Configuration
SPOONACULAR_API_KEY=your_spoonacular_api_key_here
SPOONACULAR_BASE_URL=https://api.spoonacular.com/recipes

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

3. **Lấy Spoonacular API key:**
- Đăng ký tại [Spoonacular](https://spoonacular.com/food-api)
- Copy API key vào file .env

## 🚀 Chạy ứng dụng

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Server sẽ chạy tại: `http://localhost:5000`

## 📚 API Endpoints

### Health Check
```
GET /api/health
```

### Tìm kiếm công thức theo nguyên liệu
```
POST /api/recipes/search-by-ingredients
```

**Request Body:**
```json
{
  "ingredients": ["chicken", "rice", "onion"],
  "maxReadyTime": 60,
  "diet": "ketogenic",
  "cuisine": "italian",
  "intolerances": "gluten",
  "number": 20,
  "ranking": 2
}
```

### Tìm kiếm công thức theo từ khóa
```
GET /api/recipes/search?query=pasta&cuisine=italian&diet=vegetarian
```

### Lấy thông tin chi tiết công thức
```
GET /api/recipes/:recipeId
```

### Lấy danh sách ẩm thực
```
GET /api/recipes/cuisines
```

### Lấy danh sách chế độ ăn
```
GET /api/recipes/diets
```

## 🔧 Cấu trúc thư mục

```
Backend/
├── config/
│   └── config.js          # Cấu hình ứng dụng
├── controller/
│   └── recipeController.js # Xử lý logic API
├── middleware/
│   └── errorHandler.js     # Xử lý lỗi
├── routes/
│   └── recipeRoutes.js     # Định tuyến API
├── services/
│   └── spoonacularService.js # Tương tác với Spoonacular API
├── server.js              # Entry point
├── package.json
└── README.md
```

## 🛡️ Bảo mật

- **Helmet.js**: Bảo vệ headers HTTP
- **CORS**: Cấu hình Cross-Origin Resource Sharing
- **Rate Limiting**: Giới hạn số request
- **Input Validation**: Kiểm tra dữ liệu đầu vào
- **Error Handling**: Xử lý lỗi an toàn

## 📊 Response Format

**Success Response:**
```json
{
  "success": true,
  "data": {
    "recipes": [...],
    "total": 20,
    "searchParams": {...}
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error message"
}
```

## 🔍 Debugging

**Development logs:**
```bash
npm run dev
```

**Check API health:**
```bash
curl http://localhost:5000/api/health
```

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment | development |
| `SPOONACULAR_API_KEY` | Spoonacular API key | Required |
| `SPOONACULAR_BASE_URL` | Spoonacular API URL | https://api.spoonacular.com/recipes |
| `CORS_ORIGIN` | Allowed CORS origin | http://localhost:3000 |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | 900000 (15 min) |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | 100 |

## 🤝 Contributing

1. Fork repository
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Tạo Pull Request

## 📄 License

ISC License

## 🆘 Support

Nếu gặp vấn đề, vui lòng tạo issue hoặc liên hệ team.
