# DevInterview – Hướng dẫn chạy dự án

Repository này gồm 2 phần:

- **backend/**: API viết bằng FastAPI (Python)
- **frontend/**: giao diện web viết bằng React + Vite

---

## 1. Chuẩn bị môi trường

### Yêu cầu chung

- Đã cài **Git**
- Đã cài **Node.js** (>= 18 khuyến nghị)
- Đã cài **Python 3.10+**

---

## 2. Chạy backend (FastAPI)

Trong thư mục gốc của dự án:

```bash
cd backend
```

### 2.1. Tạo và kích hoạt virtual environment (khuyến nghị)

**Windows (PowerShell):**

```bash
python -m venv .venv
.venv\Scripts\activate
```

### 2.2. Cài dependency

```bash
pip install -r requirements.txt
```

### 2.3. Chạy server FastAPI

```bash
uvicorn main:app --reload --port 8000
```

Backend sẽ chạy tại:

- http://localhost:8000
- Tài liệu Swagger: http://localhost:8000/docs

---

## 3. Chạy frontend (React + Vite)

Mở terminal mới, từ thư mục gốc dự án:

```bash
cd frontend
```

### 3.1. Cài dependency

```bash
npm install
```

### 3.2. Chạy dev server

```bash
npm run dev
```

Frontend mặc định chạy tại:

- http://localhost:5173

---

## 4. Luồng đăng nhập / đăng ký

- Trang **Đăng ký** gọi API:
  - `POST http://localhost:8000/api/register`
- Trang **Đăng nhập** gọi API:
  - `POST http://localhost:8000/api/login`
- Sau khi đăng nhập thành công:
  - Thông tin user được lưu trong `localStorage`
  - Navbar hiển thị **Avatar** và nút **Logout**

Đảm bảo luôn chạy **backend** trước (port 8000) rồi mới mở **frontend** để tránh lỗi gọi API.

---

## 5. Video call với Agora.io

Trang **Interview** sử dụng Agora Web SDK để thực hiện video call.

### 5.1. Cài dependency (frontend)

Trong thư mục `frontend`:

```bash
npm install agora-rtc-sdk-ng
```

### 5.2. Cấu hình biến môi trường

Tạo file `.env.local` bên trong thư mục `frontend` (file này đã được ignore trong `.gitignore`):

```bash
VITE_AGORA_APP_ID=your_agora_app_id
VITE_AGORA_TOKEN=your_temp_token_or_generated_token
```

- `VITE_AGORA_APP_ID`: lấy trong phần Dashboard của Agora.
- `VITE_AGORA_TOKEN`: có thể dùng Temporary Token trong giai đoạn phát triển, nhớ chọn đúng channel name khớp với giá trị mặc định trong code (`dev-interview`) hoặc tên phòng bạn nhập.

### 5.3. Sử dụng trên UI

- Vào trang **Interview** (`/analytics` → điều chỉnh route nếu cần, hoặc truy cập `/interview` nếu bạn thêm route riêng).
- Nhập tên phòng (mặc định là `dev-interview`).
- Bấm **Tham gia phòng** để bật camera/mic và kết nối.
- Bấm **Rời phòng** để thoát, tắt track và giải phóng tài nguyên.
