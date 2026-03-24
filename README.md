# kiemtra01_03.13_ducdt

Dự án microservice thương mại điện tử — ducdt

---

## Kiến trúc hệ thống

```
                        ┌─────────────┐
                        │  Nginx GW   │ :80
                        └──────┬──────┘
          ┌───────────┬─────────┼─────────┬──────────────┐
          ▼           ▼         ▼         ▼              ▼
   ┌─────────┐ ┌──────────┐ ┌───────┐ ┌────────┐  ┌──────────┐
   │  Staff  │ │ Customer │ │Laptop │ │ Mobile │  │ Frontend │
   │  :8001  │ │  :8002   │ │ :8003 │ │  :8004 │  │  React   │
   │ Django  │ │  Django  │ │Django │ │ Django │  │:3001/3002│
   └────┬────┘ └────┬─────┘ └───┬───┘ └───┬────┘  └──────────┘
        │           │            │          │
   ┌────▼───┐  ┌────▼────┐  ┌───▼──────────▼─────┐
   │ MySQL  │  │  MySQL  │  │      PostgreSQL     │
   │staff_db│  │cust._db │  │ laptop_db│mobile_db │
   └────────┘  └─────────┘  └────────────────────┘
```

## Services

| Service | Port | DB | Chức năng |
|---------|------|----|-----------|
| staff-service | 8001 | MySQL | Quản lý sản phẩm (CRUD items, categories) |
| customer-service | 8002 | MySQL | Đăng ký, đăng nhập, giỏ hàng, tìm kiếm |
| laptop-service | 8003 | PostgreSQL | CRUD laptop + thông số kỹ thuật |
| mobile-service | 8004 | PostgreSQL | CRUD điện thoại + thông số kỹ thuật |

## Frontend

| App | Port | Mô tả |
|-----|------|-------|
| staff-frontend | 3001 | Quản lý sản phẩm, laptop, mobile |
| customer-frontend | 3002 | Mua sắm, tìm kiếm, giỏ hàng |

---

## Cài đặt & Chạy

### Yêu cầu
- Docker >= 24.0
- Docker Compose >= 2.0

### 1. Clone / giải nén project
```bash
cd kiemtra01_03.13_ducdt
```

### 2. Chạy toàn bộ hệ thống
```bash
docker compose up --build
```

> Lần đầu build mất khoảng 5–10 phút.

### 3. Truy cập

| URL | Mô tả |
|-----|-------|
| http://localhost:3001 | Giao diện Staff |
| http://localhost:3002 | Giao diện Customer |
| http://localhost:8001/api/staff/ | Staff API |
| http://localhost:8002/api/customer/ | Customer API |
| http://localhost:8003/api/laptop/ | Laptop API |
| http://localhost:8004/api/mobile/ | Mobile API |

### 4. Tạo tài khoản Admin (Staff)
```bash
docker exec -it staff-service python manage.py createsuperuser
```

---

## API Endpoints

### Staff Service (:8001)
```
POST   /api/staff/token/              # Đăng nhập
GET    /api/staff/items/              # Danh sách sản phẩm
POST   /api/staff/items/              # Thêm sản phẩm
PATCH  /api/staff/items/{id}/         # Sửa sản phẩm
DELETE /api/staff/items/{id}/         # Xóa sản phẩm
GET    /api/staff/items/stats/        # Thống kê
GET    /api/staff/categories/         # Danh mục
```

### Customer Service (:8002)
```
POST   /api/customer/auth/register/   # Đăng ký
POST   /api/customer/auth/login/      # Đăng nhập
GET    /api/customer/auth/profile/    # Thông tin cá nhân
GET    /api/customer/cart/            # Xem giỏ hàng
POST   /api/customer/cart/items/      # Thêm vào giỏ
PUT    /api/customer/cart/items/{id}/ # Cập nhật số lượng
DELETE /api/customer/cart/items/{id}/ # Xóa khỏi giỏ
GET    /api/customer/search/?q=...    # Tìm kiếm
```

### Laptop Service (:8003)
```
GET    /api/laptop/laptops/           # Danh sách laptop
POST   /api/laptop/laptops/           # Thêm laptop
PATCH  /api/laptop/laptops/{id}/      # Sửa laptop
DELETE /api/laptop/laptops/{id}/      # Xóa laptop
GET    /api/laptop/brands/            # Thương hiệu
```

### Mobile Service (:8004)
```
GET    /api/mobile/mobiles/           # Danh sách mobile
POST   /api/mobile/mobiles/           # Thêm mobile
PATCH  /api/mobile/mobiles/{id}/      # Sửa mobile
DELETE /api/mobile/mobiles/{id}/      # Xóa mobile
GET    /api/mobile/brands/            # Thương hiệu
```

---

## Biến môi trường

Các biến được cấu hình trong `docker-compose.yml`. Để thay đổi mật khẩu database cho production, sửa:
```yaml
MYSQL_ROOT_PASSWORD: your_password
POSTGRES_PASSWORD: your_password
```

---

## Tác giả
- **ducdt** — kiemtra01_03.13_ducdt
