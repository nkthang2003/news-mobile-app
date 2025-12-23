# 📱 Mobile News Reading Application

## 1. Giới thiệu

Dự án **Mobile News Reading Application** là một ứng dụng đọc báo trên thiết bị di động, được xây dựng nhằm phục vụ môn học **Lập trình di động**.

Ứng dụng cho phép người dùng:

- Xem tin tức theo chuyên mục
- Đọc chi tiết bài báo
- Tìm kiếm bài viết
- Lưu bài báo yêu thích
- Bình luận và theo dõi nội dung quan tâm

---

## 2. Công nghệ sử dụng

### Frontend (Mobile App)

- **React Native** với **Expo**
- **TypeScript**
- **Expo Router** (Navigation)
- **Axios** (HTTP Client)
- **TanStack Query** (Data fetching & caching)
- **Zustand** (State Management)
- **react-native-render-html** (Hiển thị nội dung bài báo)

---

## 3. Cấu trúc thư mục

```
├── app/                    # Màn hình & navigation (Expo Router)
│   ├── (tabs)/            # Tab screens
│   │   ├── index.tsx      # Home screen
│   │   ├── categories.tsx # Categories screen
│   │   ├── favorites.tsx  # Favorites screen
│   │   └── profile.tsx    # Profile screen
│   ├── article/[id].tsx   # Article detail screen
│   ├── category/[id].tsx  # Category articles screen
│   └── search.tsx         # Search screen
├── src/
│   ├── components/        # Các component dùng chung
│   ├── services/          # Gọi API
│   ├── stores/            # State management (Zustand)
│   ├── hooks/             # Custom hooks
│   ├── types/             # Định nghĩa TypeScript
│   ├── utils/             # Hàm tiện ích
│   ├── constants/         # Hằng số
│   ├── providers/         # React providers
│   └── data/              # Mock data
├── constants/             # Theme constants
├── components/            # Expo default components
└── hooks/                 # Expo default hooks
```

---

## 4. Các chức năng chính

### 4.1 Trang chủ (Home)

- Hiển thị danh sách bài báo mới nhất
- Hiển thị bài viết nổi bật (Featured)
- Lọc theo chuyên mục
- Hỗ trợ pull-to-refresh

### 4.2 Chuyên mục (Categories)

- Hiển thị danh sách các chuyên mục
- Xem bài viết theo từng chuyên mục

### 4.3 Chi tiết bài báo (Article Detail)

- Hiển thị nội dung đầy đủ của bài viết (HTML)
- Hiển thị thông tin tác giả, thời gian đăng
- Lưu bài báo vào danh sách yêu thích
- Xem và thêm bình luận

### 4.4 Tìm kiếm (Search)

- Tìm kiếm bài báo theo từ khóa
- Hiển thị kết quả tìm kiếm theo thời gian thực
- Trending topics

### 4.5 Yêu thích (Favorites)

- Xem danh sách bài báo đã lưu
- Xóa bài báo khỏi danh sách yêu thích

### 4.6 Hồ sơ (Profile)

- Thông tin người dùng
- Cài đặt ứng dụng

---

## 5. Hướng dẫn chạy dự án

### Cài đặt dependencies

```bash
npm install
```

### Chạy ứng dụng

```bash
npx expo start
```

- Mở ứng dụng **Expo Go** trên điện thoại
- Quét QR code để chạy app

### Chạy trên Android Emulator

```bash
npx expo start --android
```

### Chạy trên iOS Simulator

```bash
npx expo start --ios
```

---

## 6. Cấu hình API

Để kết nối với backend API, cập nhật URL trong file `src/constants/api.ts`:

```typescript
export const API_BASE_URL = "http://your-api-url/api";
```

Hoặc sử dụng biến môi trường:

```bash
EXPO_PUBLIC_API_URL=http://your-api-url/api
```

---

## 7. Mô hình dữ liệu

- **User**: Thông tin người dùng
- **Article**: Bài báo
- **Category**: Chuyên mục
- **Author**: Tác giả
- **FavoriteArticle**: Bài báo yêu thích
- **Comment**: Bình luận

---

## 8. Hướng phát triển trong tương lai

- Push notification cho tin nóng
- Dark mode
- Offline reading
- Cá nhân hóa nội dung theo hành vi người dùng

---

## 9. Nhóm thực hiện

- Số lượng thành viên: 3
- Vai trò:
  - Frontend Mobile
  - Backend API
  - CMS & Báo cáo
