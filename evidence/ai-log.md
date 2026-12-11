# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | dựng màn **"Lịch theo phòng"** trong `starter-booking-app`. | Thêm màn "Lịch theo phòng" có bộ chọn phòng, danh sách lịch chỉ xem, API lọc theo `roomId`; giữ các màn cũ. | **Build:** Các lệnh theo checklist: `npm.cmd install`, `npm.cmd run build`. Build đã được kiểm tra thành công bằng `node node_modules/vite/bin/vite.js build` (32 modules transformed); không chạy `npm.cmd install` vì dependencies đã có. **Chạy app:** Các lệnh theo checklist: `npm.cmd run server`, `npm.cmd run dev`; mở `http://localhost:5190`. Đã mở giao diện và chọn lần lượt Phòng Sen, Phòng Trúc, Phòng Mai; mỗi phòng hiện đúng lịch, chủ lịch, thứ/ngày và giờ. Không có nút thao tác trên thẻ lịch. Đã mở 3 màn cũ: Phòng họp, Đặt phòng, Lịch của tôi; các màn đều render bình thường. **DB/API:** Checklist gồm `npm.cmd run show:bookings` để xem bảng `bookings` và `Invoke-RestMethod` với `/api/rooms`, `/api/bookings`, `/api/bookings?owner=Nam`; riêng `show:bookings` chưa chạy. Đã kiểm tra API tương đương bằng `curl.exe`: xác nhận `owner=Nam` vẫn trả lịch của Nam và kiểm tra `roomId=1`, `roomId=2`, `roomId=3`; mỗi truy vấn chỉ trả lịch của phòng tương ứng. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Không phát hiện sai lệch trong các phần đã kiểm tra.
- Phát hiện bằng cách nào: Build thành công; xem trực tiếp giao diện, chọn từng phòng; đối chiếu kết quả API theo `roomId` và `owner`; mở lại cả 3 màn cũ.
- Đã xử lý và kiểm lại ra sao: Không cần chỉnh sửa thêm. Chưa kiểm tra trực quan trạng thái phòng không có lịch hoặc tạo dữ liệu đã hủy để xác nhận chúng không xuất hiện; dữ liệu hiện có đều có lịch. Có thể kiểm tra thêm sau bằng `npm.cmd run show:bookings` và chọn một phòng không có booking (nếu có dữ liệu phù hợp).
