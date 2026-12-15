# Kế hoạch Boya Vocab Studio 2.0

## Hiện trạng tại 5fe09a1

Kho ban đầu chứa một tệp index.html. CSS lấy từ Tailwind CDN và phông từ Google. Một bài có 26 từ, 5 bài tập soạn tay. Tìm kiếm xuyên bài, phát âm bằng Web Speech, tra Hanzii, ẩn nghĩa và Pinyin chạy trên trình duyệt. Bộ tạo bài tập trộn từ bài cũ, lưu tạm theo bài và dạng, hỗ trợ ngữ cảnh, kết hợp từ, xếp câu và dịch Việt sang Trung. Dữ liệu nhập v1 chỉ lưu trong trình duyệt. Bộ đọc cũ tách dòng theo dấu | kể cả khi chọn JSON, tự chèn nội dung thay thế và bỏ qua lỗi ghi.

Giữ nguyên khối officialBoyaLessons, giao diện thẻ, các tab và bốn dạng bài. Tách dữ liệu bổ sung, mã Studio và máy chủ tùy chọn. CSS cục bộ giữ bảng màu, phông dự phòng theo hệ điều hành có thể khác. Xóa bộ nhớ bài tập sau sửa. Không ghi ngược vào dữ liệu v1.

## Các giai đoạn theo ưu tiên

| Giai đoạn | Đã triển khai trên nhánh | Điều kiện cần kiểm tra tiếp |
|---|---|---|
| 1 · Dữ liệu miễn phí | V2 đọc v1, sao lưu, khôi phục, quản lý bài và từ, nhập TXT/CSV/JSON, lọc trùng | Thử với bản sao thư viện thật trước khi chuyển thiết bị |
| 2 · Tự học miễn phí | Học sâu cho 26 từ, thẻ nhớ, điền từ, nghe viết, dịch hai chiều, lịch ôn, thống kê, ẩn gợi ý, giao diện tối | Rà từng cấu trúc, từ loại, câu sai và đáp án trong ghi chú cũ. Bổ sung ví dụ độc lập cho từng nghĩa phụ và kiểm tra thanh điệu. Thử Safari iPhone, micro, giọng đọc và Hanzii thật |
| 3 · Xử lý tài liệu cục bộ | DOCX, PDF chữ và scan, OCR ảnh, gợi ý Pinyin, duyệt trước khi tạo bài | Thử DOC cũ, ảnh mờ, trang nhiều cột và giáo trình thực tế. Chưa tự hiểu mọi bố cục |
| 4 · Đồng bộ riêng | SQLite lưu phiên bản, tải lên và tải về thủ công, chặn ghi đè bản mới hơn | Thử qua HTTPS trên iPhone thật và máy tính. Kiểm tra khôi phục khi mạng ngắt |
| 5 · AI tùy chọn | Backend giữ khóa, tạo bài từ văn bản, giải thích, sinh bài tập và sửa câu | Cần khóa và quyền model để kiểm tra phản hồi thật, chi phí, tính đúng và đủ của nội dung |
| 6 · Phát hành | Bộ kiểm thử tự động và hướng dẫn cấu hình | Chỉ mở Pull Request khi xử lý xong các mục kiểm thử còn lại. Chưa triển khai lên trang đang dùng |

Có thể quay về bản gốc bằng cách phục vụ lại phiên bản main tại cùng địa chỉ. Các chỉnh sửa v2 không tự xuất hiện trong v1. Luôn sao lưu JSON trước khi chuyển phiên bản.
