# Kế hoạch Boya Vocab Studio 2.0

## Ưu tiên GitHub Pages

Dùng [định dạng bài chung](docs/IMPORT_GUIDE.md) và các tệp trong data/ làm nguồn chính. Ưu tiên ChatGPT bên ngoài để đọc PDF, sau đó Codex kiểm tra và đưa nội dung vào Git. Giữ OCR, AI tích hợp và đồng bộ máy chủ là lựa chọn bổ sung.

## Cập nhật nhánh thử nghiệm

Đã bổ sung hai cách dùng mỗi mục cho 26 từ bài 1 và 30 mục bài 2. Bài 2 dùng danh sách từ trong bản PDF nén 238 trang, số trang PDF 27–29 tương ứng trang in 13–15. Đã kiểm tra nhập PDF thật bằng Chromium và máy chủ cục bộ. Các ví dụ bổ sung do Studio biên soạn, chưa có giáo viên độc lập thẩm định. Hướng dẫn mới nằm trong [TRY.md](TRY.md) và [WINDOWS.md](WINDOWS.md).

## Hiện trạng tại 5fe09a1

Kho ban đầu chứa một tệp index.html. CSS lấy từ Tailwind CDN và phông từ Google. Một bài có 26 từ, 5 bài tập soạn tay. Tìm kiếm xuyên bài, phát âm bằng Web Speech, tra Hanzii, ẩn nghĩa và Pinyin chạy trên trình duyệt. Bộ tạo bài tập trộn từ bài cũ, lưu tạm theo bài và dạng, hỗ trợ ngữ cảnh, kết hợp từ, xếp câu và dịch Việt sang Trung. Dữ liệu nhập v1 chỉ lưu trong trình duyệt. Bộ đọc cũ tách dòng theo dấu | kể cả khi chọn JSON, tự chèn nội dung thay thế và bỏ qua lỗi ghi.

Dữ liệu bài gốc và nội dung bổ sung đã chuyển sang data/lesson-01.json và data/lesson-02.json. Giữ giao diện thẻ, các tab và bốn dạng bài cũ. Mục 11 dạng bài hỗ trợ cả câu có sẵn và câu tự tạo. Tách dữ liệu bổ sung, mã Studio và máy chủ tùy chọn. CSS cục bộ giữ bảng màu, phông dự phòng theo hệ điều hành có thể khác. Xóa bộ nhớ bài tập sau sửa. Không ghi ngược vào dữ liệu v1.

## Các giai đoạn theo ưu tiên

| Giai đoạn | Đã triển khai trên nhánh | Điều kiện cần kiểm tra tiếp |
|---|---|---|
| 1 · Dữ liệu miễn phí | V2 đọc v1, sao lưu, khôi phục, quản lý bài và từ, nhập TXT/CSV/JSON, lọc trùng | Thử với bản sao thư viện thật trước khi chuyển thiết bị |
| 2 · Tự học miễn phí | Học sâu cho 26 từ, thẻ nhớ, điền từ, nghe viết, dịch hai chiều, lịch ôn, thống kê, ẩn gợi ý, giao diện tối | Đề nghị người dạy rà lại ngữ liệu. Thử Safari iPhone, micro, giọng đọc và Hanzii thật |
| 3 · Xử lý tài liệu cục bộ | DOCX, PDF chữ và scan, OCR ảnh, gợi ý Pinyin, duyệt trước khi tạo bài | Thử thêm DOC cũ, ảnh mờ và trang nhiều cột. Chưa tự hiểu mọi bố cục |
| 4 · Đồng bộ riêng | SQLite lưu phiên bản, tải lên và tải về thủ công, chặn ghi đè bản mới hơn | Thử qua HTTPS trên iPhone thật và máy tính. Kiểm tra khôi phục khi mạng ngắt |
| 5 · AI tùy chọn | Backend giữ khóa, tạo bài từ văn bản, giải thích, sinh bài tập và sửa câu | Cần khóa và quyền model để kiểm tra phản hồi thật, chi phí, tính đúng và đủ của nội dung |
| 6 · Phát hành | Bộ kiểm thử tự động và hướng dẫn cấu hình | Chỉ mở Pull Request khi xử lý xong các mục kiểm thử còn lại. Chưa triển khai lên trang đang dùng |

Xem [quy trình quay lui](docs/RELEASE_2.0.md) để phục hồi phiên bản tại tag pre-studio-2.0. Các chỉnh sửa v2 không tự xuất hiện trong v1. Luôn sao lưu JSON trước khi chuyển phiên bản.

## Công việc cho phiên bản 2.1

- [ ] Kiểm tra nhận diện từ đơn âm tiết trên Chrome Windows 10 bằng micro thật. Phân biệt có tín hiệu, kết quả tạm và trường hợp dịch vụ không trả văn bản.
- [ ] Tái hiện lỗi Safari qua nhiều lượt nhận diện liên tiếp trên iPhone 14 Pro Max.

Safari trên iPhone 14 Pro Max đôi khi nhận diện được một lần sau khi mở trang rồi không phản hồi ở các lần tiếp theo, dù đã bật Siri và cho phép micro. Chưa xác nhận nguyên nhân. Khi kiểm tra trên máy thật, đối chiếu trạng thái cấp quyền, thu tín hiệu, phát lại và chuỗi sự kiện nhận diện qua ba lượt liên tiếp. Giữ riêng việc xử lý Safari cho đợt sau.
