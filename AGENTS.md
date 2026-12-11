# Quy ước dự án

- Mọi màn hình mới phải gắn vào thanh điều hướng `.app-nav` (`.nav-btn`) trong `src/main.jsx` và giữ nguyên 3 màn cũ ("Phòng họp", "Đặt phòng", "Lịch của tôi") hoạt động bình thường.
- Màn "Lịch theo phòng" phải có bộ chọn phòng lấy từ `GET /api/rooms` và hiển thị tất cả lịch của phòng đang chọn (không lọc theo `owner`).
- Danh sách lịch chỉ gồm bản ghi chưa hủy (`cancelled_at IS NULL`), sắp xếp tăng dần theo `date` rồi `startTime`.
- Mỗi thẻ lịch hiển thị đủ `owner`, `title`, ngày dạng `Thứ ..., DD/MM` và giờ `HH:MM–HH:MM`, dùng các class `.booking-list`, `.booking-card`, `.empty-state` trong `src/styles.css`.
- Khi phòng đang chọn không có lịch, hiển thị lời nhắn rõ ràng trong `.empty-state` (ví dụ: "Phòng này chưa có lịch đặt nào.").
- Màn "Lịch theo phòng" chỉ để xem: không có nút đặt phòng, đổi giờ hay hủy lịch trên thẻ lịch.
- Nếu mở rộng `GET /api/bookings` hỗ trợ `?roomId=`, phải giữ nguyên hành vi cũ khi không truyền `roomId` hoặc khi truyền `owner`.
- Sau khi sửa, kiểm tra thực tế trên giao diện: chọn từng phòng thấy đúng lịch/lời nhắn, không có nút thao tác, và 3 màn cũ vẫn chạy bình thường.
