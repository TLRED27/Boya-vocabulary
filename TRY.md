# Thử nghiệm Boya Vocab Studio 2.0

Chạy theo [WINDOWS.md](WINDOWS.md). Nên thử bằng hồ sơ trình duyệt trống. Trước khi thay đổi dữ liệu thật, dùng **Sao lưu** và giữ tệp ở nơi riêng tư. Tải lại trang giữa các lần thử để kiểm tra dữ liệu có được lưu.

## Kiểm tra theo từng tính năng

| Thao tác | Kết quả cần kiểm tra |
|---|---|
| Mở bài 1, tìm 商场 (shāngchǎng, trung tâm thương mại) rồi mở Học sâu | Có nghĩa cốt lõi, hai tình huống, mỗi tình huống có cụm minh họa, hai câu riêng, phiên âm và dịch. Thử nghe từng câu, tra Hanzii và ẩn Pinyin/nghĩa. |
| Bấm **＋ Bài 2 · Nhật ký** | Xem trước 30 mục và 30 bài dịch. Bấm Hủy bỏ để kiểm tra chưa ghi dữ liệu. Mở lại rồi bấm **Lưu & Tạo bài luyện tập**. Nút bài 2 từ đó chuyển sang bài đã lưu. |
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
4. OCR có thể đọc nhầm ký tự, Pinyin và ranh giới cột. Không coi số dòng là số từ. Để dùng ngay bài đã đối chiếu, đóng cửa sổ, chọn **＋ Bài 2 · Nhật ký** và xác nhận thay bản nháp nếu được hỏi. Hai luồng này độc lập.

## Tạo bài bằng ChatGPT bên ngoài

Tải [example.json](example.json) hoặc bấm **Tải JSON mẫu** trong cửa sổ Thêm bài. Đính kèm mẫu và trang tài liệu bạn có quyền sử dụng trong ChatGPT. Không gửi bản sao tiến độ, mật khẩu Studio hay khóa API. Có thể dùng yêu cầu sau.

> Tạo tệp JSON UTF-8 theo đúng example.json, format boya-2. Giữ đúng thứ tự từ, chỉ dùng mục đọc được trong nguồn. Nếu có mục không rõ, báo số mục để tôi xác nhận trước khi tạo tệp. Soạn ví dụ mới, phân biệt với nguyên văn. Mỗi từ cần word, pinyin có dấu, pos, meaning, core và uses. Mỗi phần tử uses có phrase gồm cn, pinyin, vi, context giải thích hoàn cảnh và examples gồm ít nhất hai câu khác nhau cũng đủ cn, pinyin, vi. Trong compare và errors, kèm phiên âm và dịch cho mọi chữ Hán. Thêm exercises theo các mẫu, trỏ focus đúng chữ Hán đã dùng. Không chèn HTML, Markdown hay lời dẫn vào tệp.

Tải kết quả về, chọn **Thêm bài → JSON**, xem trước, đối chiếu rồi lưu. Không cần bấm nút AI tích hợp. Không cần mua API Key để nhập tệp. Tệp phải là JSON thuần, không có dấu bao khối mã.

- `format: "boya-2"` yêu cầu tiêu đề, ít nhất một từ và một bài tập. Có thể lặp lại các phần tử `uses` để thêm cụm từ và tình huống. Nếu thiếu ví dụ chính, thẻ dùng ví dụ đầu tiên. Bộ kiểm tra xác nhận trường, dấu thanh và câu trùng trong từng cách dùng, không thể bảo đảm bản dịch hoặc cách đọc luôn đúng.
- `context` và `collocation` có ít nhất hai lựa chọn khác nhau, đúng một `correct: true`. Mỗi lựa chọn có phản hồi. `sentence` dùng các phần khác nhau, theo đúng thứ tự trong câu mẫu. `translation` dùng một đáp án mẫu. Tất cả dạng bài cần giải thích và từ trọng tâm.
- JSON cũ dạng mảng hoặc đối tượng có `words` vẫn được hỗ trợ. Dùng **Khôi phục** cho bản sao toàn thư viện.

## Kiểm thử tự động cho người phát triển

Trên Linux cài các phụ thuộc trong README. Dùng `BOYA_PDF=/duong/dan/ban-nen.pdf python -m unittest -v` để chạy cả kiểm thử tệp thật. Nếu thiếu biến này, kiểm thử PDF thật sẽ báo bỏ qua. Chromium được đặt khung nhìn 430 × 932 CSS px trong kiểm thử bài 2. Không thay thế kiểm thử thiết bị thật hoặc kiểm định ngôn ngữ của giáo viên.
