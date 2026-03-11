# Admin - Quản trị sản phẩm

Trang admin dùng **ES modules** (`import`/`export`), nên không chạy được khi mở trực tiếp file HTML (giao thức `file://`). Cần chạy qua **HTTP**.

## Cách chạy

**1. Tại thư mục gốc project** (BT_Capstone_JS), chạy một trong các lệnh:

```bash
# Cách 1: Python 3
python3 -m http.server 8080

# Cách 2: npx serve (cần Node.js)
npx serve . -p 8080
```

**2. Mở trình duyệt:**

- Admin: http://localhost:8080/admin/
- Trang chủ: http://localhost:8080/

---

Nếu dùng **VS Code**: cài extension **Live Server**, chuột phải vào `admin/index.html` → **Open with Live Server**.
