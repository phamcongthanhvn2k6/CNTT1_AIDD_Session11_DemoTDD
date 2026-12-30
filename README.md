# Thực hành TDD (Red → Green → Refactor) — Demo Đặt Phòng

- **Sinh viên:** Phạm Công Thành — Lớp **CNTT1**
- **Starter kit:** `AI-Driven-Software-Development-PTIT/SESSION11-ADID-Demo-Starter-Kit`

## 1. Quy trình thực hiện
1. **Red (`128bd73`):** Tạo tệp `tests/validation.test.js` kiểm tra 3 quy tắc (`end <= start` trả `400`, hủy lại lịch đã hủy trả `409`, đặt lại khung giờ vừa hủy trả `201`) -> chạy test báo **2 fail, 1 pass**.
2. **Green (`6acab5b`):** Cập nhật `src/app.js` để pass toàn bộ test mà không sửa tệp test -> **11/11 pass**.
3. **Refactor (`5a36a3f`):** Tách `isValidBookingInput`, `hasTimeConflict`, `readJsonBody` trong `src/app.js`, chạy lại toàn bộ 3 tệp test (`booking.test.js`, `cancel.test.js`, `validation.test.js`) -> **11/11 pass**.

## 2. Ảnh chụp hội thoại AI & kết quả TDD
![Hội thoại TDD với AI](img/tdd-conversation.png)
