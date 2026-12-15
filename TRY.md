# Thử nghiệm Boya Vocab Studio 2.0

Mở trang GitHub Pages đã triển khai. Chỉ dùng [WINDOWS.md](WINDOWS.md) nếu cần backend riêng. Nên thử bằng hồ sơ trình duyệt trống. Trước khi thay đổi dữ liệu thật, dùng **Sao lưu** và giữ tệp ở nơi riêng tư. Tải lại trang giữa các lần thử để kiểm tra dữ liệu có được lưu.

## Kiểm tra theo từng tính năng

| Thao tác | Kết quả cần kiểm tra |
|---|---|
| Mở bài 1, tìm 商场 (shāngchǎng, trung tâm thương mại) rồi mở Học sâu | Có nghĩa cốt lõi, hai tình huống, mỗi tình huống có cụm minh họa, hai câu riêng, phiên âm và dịch. Thử nghe từng câu, tra Hanzii và ẩn Pinyin/nghĩa. |
| Mở **Bài 2** trong danh sách hoặc **Thư viện GitHub** | Có sẵn 30 mục và 30 bài dịch, không cần nhập lại. |
| Kiểm tra từ đầu và cuối | PDF 27 có mục 1–7, bắt đầu 头 (tóu, đầu tiên). PDF 28 có mục 8–19, bắt đầu 首先 (shǒuxiān, trước tiên). PDF 29 có mục 20–30, kết thúc ……通 (…tōng, người am hiểu). 老（是） (lǎo shì, cứ mãi) là một mục. |
| Chọn Luyện tập | Thử trắc nghiệm, kết hợp từ, sắp xếp câu và dịch. Bật hai tùy chọn ẩn, chấm bài và kiểm tra kết quả. Bài 2 có 30 câu dịch riêng, các dạng còn lại sinh từ dữ liệu. Dịch tự do có thể khác mẫu. |
| Chọn Ôn tập | Thử Flashcard, nghe viết, điền từ và dịch hai chiều. Đánh dấu một từ chưa thuộc, lọc từ sai và xem thống kê. Ôn lại sau 10 phút để kiểm tra lịch. |
| Thử Quản lý bài | Dùng bài thử riêng để đổi tên, thêm, sửa, xóa từ và hoàn tác. Khi có danh sách cách dùng, chỉnh phần JSON chi tiết. Nếu đổi chữ Hán, tự kiểm tra và cập nhật câu mẫu liên quan. |
| Sao lưu và Khôi phục | Tải JSON rồi khôi phục trong hồ sơ trình duyệt khác. Xác nhận đủ bài, các ví dụ và tiến độ. Khôi phục thay toàn bộ thư viện sau xác nhận. |
| Đồng bộ | Trong backend riêng, máy A tải lên, máy B tải về, kiểm tra từ đã học. A tiếp tục học và tải lên. B thử tải lên khi chưa tải về bản mới, máy chủ phải báo xung đột. Sao lưu B trước khi tải lại. |
| iPhone | Thử Safari ở chiều dọc và ngang, chế độ tối, cuộn danh sách, bàn phím tiếng Trung, nghe, micro, tải lên và tải xuống từ ứng dụng Tệp. |

Bài 2 được đối chiếu trực tiếp với hình ảnh trong PDF. Từ loại và nghĩa tập trung vào cách dùng của bài. Các giải thích, ví dụ và bài tập bổ sung là nội dung tự soạn. Nếu trùng từ với thư viện cũ, chế độ JSON đầy đủ sẽ dừng để tránh mất mục. Có thể dùng hồ sơ thử khác để xem đủ cả bài mà không xóa từ cũ.

## Thử OCR với PDF 238 trang

1. Mở phiên bản chạy bằng **start.bat**. Chọn **Thêm bài → Bài 2 · 27–29** trước khi chọn tệp. Nút điền phạm vi và bật Ép OCR. Với bài khác, nhập số trang PDF tính từ 1, bao gồm hai đầu, tối đa 20 trang mỗi lượt. Để trống trang cuối nghĩa là đến hết tệp.
2. Chọn PDF. Máy chủ cá nhân nhận toàn bộ tệp và chỉ xử lý các trang đã chọn. Không cần khóa OpenAI. Không đưa PDF vào thư mục web.
3. Đọc ô văn bản và đối chiếu hình scan. Xóa tiêu đề, số trang, câu ví dụ ngoài danh sách, sửa từ sai và bổ sung nghĩa Việt. Mỗi dòng tối thiểu theo mẫu `入学|rù xué|nhập học`. Có thể thay toàn bộ bằng JSON. Chọn **Kiểm tra và xem trước từng mục**, sửa rồi kiểm tra lại trước khi lưu.
4. OCR có thể đọc nhầm ký tự, Pinyin và ranh giới cột. Không coi số dòng là số từ. Để dùng ngay bài đã đối chiếu, chọn bài 2 trong thư viện chung.

## Tạo bài bằng ChatGPT bên ngoài

Xem [hướng dẫn, câu lệnh và quy tắc dữ liệu](docs/IMPORT_GUIDE.md). Thử nhập [templates/lesson-template.json](templates/lesson-template.json) ở trình duyệt mới. Mở **11 dạng bài**, chọn nguồn biên soạn để thử từng câu. Chuyển sang nguồn tự tạo ở bài 1 và bài 2 để kiểm tra cả 11 dạng.

## Kiểm thử tự động cho người phát triển

Phần này chỉ dành cho người phát triển. Bộ kiểm thử tĩnh chạy bằng `python -m unittest -v test_pages` với Chromium, Playwright và jsonschema. Trên Linux cài các phụ thuộc trong README. Dùng `BOYA_PDF=/duong/dan/ban-nen.pdf python -m unittest -v` để chạy cả kiểm thử tệp thật. Nếu thiếu biến này, kiểm thử PDF thật sẽ báo bỏ qua. Chromium được đặt khung nhìn 430 × 932 CSS px trong kiểm thử bài 2. Không thay thế kiểm thử thiết bị thật hoặc kiểm định ngôn ngữ của giáo viên.
