# Cookify Frontend

Nền tảng hỗ trợ gợi ý món ăn từ nguyên liệu sẵn có - Frontend React

## Tính năng

- 🍳 **Tìm kiếm công thức theo nguyên liệu**: Chọn nguyên liệu có sẵn và nhận gợi ý món ăn phù hợp
- 📱 **Giao diện responsive**: Tối ưu cho desktop, tablet và mobile
- 🎨 **Thiết kế đẹp mắt**: Sử dụng theme pastel green với font Poppins
- ⭐ **Đánh giá và bình luận**: Hệ thống đánh giá sao và bình luận cho mỗi công thức
- 🔍 **Bộ lọc thông minh**: Lọc theo thời gian nấu, độ khó, chế độ ăn
- 📊 **Thông tin dinh dưỡng**: Hiển thị calories và thông tin dinh dưỡng
- ❤️ **Yêu thích**: Lưu công thức yêu thích

## Cấu trúc dự án

```
src/
├── components/          # Các component tái sử dụng
│   ├── Header.js       # Header với navigation
│   ├── Footer.js       # Footer
│   └── RecipeCard.js   # Card hiển thị công thức
├── pages/              # Các trang chính
│   ├── Home.js         # Trang chủ
│   ├── Recipes.js      # Trang danh sách công thức
│   └── RecipeDetail.js # Trang chi tiết công thức
├── services/           # API services
│   └── api.js          # Service gọi API backend
└── styles/             # CSS files
```

## Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js (version 14 trở lên)
- npm hoặc yarn

### Bước 1: Cài đặt dependencies
```bash
npm install
```

### Bước 2: Chạy ứng dụng
```bash
npm start
```

Ứng dụng sẽ chạy tại `http://localhost:3000`

### Bước 3: Chạy backend (cần thiết)
Đảm bảo backend đang chạy tại `http://localhost:5000` với API key Spoonacular đã được cấu hình.

## Cách sử dụng

1. **Trang chủ**: Chọn nguyên liệu có sẵn từ danh sách hoặc tìm kiếm
2. **Trang công thức**: Xem danh sách món ăn phù hợp, sử dụng bộ lọc
3. **Chi tiết công thức**: Xem cách làm, nguyên liệu, bình luận và đánh giá

## API Endpoints

Ứng dụng sử dụng các API endpoints sau từ backend:

- `POST /api/recipes/search-by-ingredients` - Tìm kiếm công thức theo nguyên liệu
- `GET /api/recipes/search` - Tìm kiếm công thức theo từ khóa
- `GET /api/recipes/:id` - Lấy chi tiết công thức
- `GET /api/recipes/cuisines` - Lấy danh sách ẩm thực
- `GET /api/recipes/diets` - Lấy danh sách chế độ ăn

## Công nghệ sử dụng

- **React 18** - Framework frontend
- **CSS3** - Styling với CSS variables và responsive design
- **Fetch API** - Gọi API backend
- **LocalStorage** - Lưu trữ dữ liệu tạm thời

## Tùy chỉnh

### Thay đổi theme màu
Chỉnh sửa CSS variables trong `src/index.css`:

```css
:root {
  --primary-green: #68d391;
  --cream: #fef7e6;
  --white: #ffffff;
  /* ... */
}
```

### Thêm trang mới
1. Tạo component trong `src/pages/`
2. Thêm route trong `src/App.js`
3. Thêm navigation trong `src/components/Header.js`

## Troubleshooting

### Lỗi kết nối API
- Kiểm tra backend có đang chạy không
- Kiểm tra API key Spoonacular trong backend
- Kiểm tra CORS configuration

### Lỗi hiển thị
- Clear browser cache
- Kiểm tra console để xem lỗi JavaScript
- Đảm bảo tất cả dependencies đã được cài đặt

## Đóng góp

1. Fork repository
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Tạo Pull Request

## License

MIT License
