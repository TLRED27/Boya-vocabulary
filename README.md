# Boya Vocab Studio 2.0

[Hướng dẫn phát hành và khôi phục 2.0](docs/RELEASE_2.0.md)

**[Câu lệnh ChatGPT](docs/CHATGPT_PROMPT.md)** · **[Nhập bài](docs/IMPORT_GUIDE.md)** · **[JSON mẫu](templates/lesson-template.json)** · **[JSON Schema](schemas/lesson.schema.json)** · **[Kiểm tra tính năng](TRY.md)**

## Học trên GitHub Pages

Mở trang đã triển khai trên iPhone hoặc máy tính. Chọn bài, mở **Học sâu**, **Luyện tập** hoặc **Ôn tập**. Học, nhập JSON/TXT, chấm bài theo mẫu, thống kê và sao lưu đều chạy ngay trên trình duyệt. Không cần Python, máy chủ cá nhân hay API Key. Phát âm phụ thuộc trình duyệt và giọng hệ thống. Tra Hanzii cần Internet.

- **Bài chung** nằm trong [data/](data/). [Danh mục](data/lessons.json) trỏ đến từng JSON. Bài mới xuất hiện trên mọi thiết bị khi phiên bản mới đã được triển khai và tải lại. Chỉ đẩy nhánh phát triển sẽ không cập nhật website đang phục vụ từ nhánh khác.
- **Bài riêng** nhập qua Thêm bài lưu trên trình duyệt. Nút này không ghi vào GitHub. Muốn phát hành cho mọi thiết bị, gửi JSON hoặc TXT cho Codex theo [hướng dẫn](docs/IMPORT_GUIDE.md).
- **Tiến độ riêng** không đi theo GitHub Pages. Dùng Sao lưu và Khôi phục để chuyển thủ công qua iCloud Drive hoặc bật máy chủ riêng tùy chọn. Bản sao lưu bao gồm toàn bộ thư viện. Khôi phục sẽ thay thế dữ liệu cá nhân, không tự gộp. Bài chung chưa chỉnh sửa dùng nội dung mới nhất.
- Khi nguồn cập nhật, ứng dụng mở bài chung mới và giữ một bản riêng. Chọn **Thư viện GitHub → Mở lại bản riêng** để xem lại. **Thư viện GitHub → Dùng bản GitHub** trả bài đó về bản đã phát hành sau khi xác nhận. Bài chung xóa trên máy có thể hiện lại từ thư viện. Bản cũ không đánh dấu chỉnh sửa sẽ được giữ thận trọng như bản cá nhân.

Định dạng bài học `boya-3` dùng ID ổn định để giữ tiến độ. Phiên bản lưu trữ trên trình duyệt vẫn là v2.

**Giữ dữ liệu cũ.** Dùng cùng trình duyệt, giao thức, tên miền và cổng với trang cũ. Khi chưa có bản v2, ứng dụng đọc bài gốc và `boya_custom_lessons_v1`. Khóa cũ không bị ghi. Nhấn **Sao lưu** để tải JSON trước khi chỉnh sửa, chuyển máy, đổi địa chỉ hay xóa bộ nhớ trình duyệt. V2 ghi vào `boya_studio_v2`. Nếu trình duyệt chặn ghi hoặc dữ liệu hỏng, giữ nguyên bộ nhớ và xuất bản gốc từ trình duyệt trước khi xử lý. Bản 2.0 không đọc được bộ nhớ ở địa chỉ khác.

- **Thêm bài** nhận TXT phân cách bằng dấu |, tab, CSV không tiêu đề (đặt trường có dấu phẩy trong ngoặc kép) hoặc JSON UTF-8. Cần ít nhất chữ Hán, Pinyin và nghĩa Việt. Thứ tự các cột giống ô nhập. Từ trùng được so theo chữ Hán chuẩn hóa NFKC bỏ khoảng trắng trong toàn thư viện. Với từ nhiều nghĩa, bổ sung vào từ hiện có.
- **Quản lý bài** cho đổi tên, thêm, sửa và xóa. Luôn giữ ít nhất một bài và một từ. Có thể khôi phục một bản trước thao tác quản lý gần nhất, gồm cả tiến độ. Dữ liệu giáo trình trong mã nguồn giữ nguyên.
- **Khôi phục** thay toàn bộ dữ liệu bằng bản sao v2 sau khi xác nhận. Tệp sao lưu chứa nội dung cá nhân ở dạng rõ. Giữ tệp ở nơi riêng tư.
- **Ôn tập** theo bài đang chọn. Trả lời sai sẽ ôn lại sau 10 phút. Các mức đúng lần lượt hẹn sau 1, 3, 7, 14, 30, 60 ngày. Từ chưa thuộc có mức dưới 2. Bộ lọc đã sai ưu tiên số lỗi cao nhất. Điền từ chỉ dùng ví dụ chứa đúng chuỗi từ. Dịch tự do dùng câu mẫu để tự đánh giá. Phần dịch gốc so khớp câu mẫu, có thể bỏ sót cách diễn đạt khác. Chỉ ẩn gợi ý, vẫn giữ dữ kiện cần để làm bài.
- Giọng đọc cần giọng Trung trên thiết bị. Nhận giọng nói phụ thuộc Web Speech API, HTTPS, quyền micro và có thể dùng dịch vụ của trình duyệt. Điểm là mức khớp bản chép lời, không đánh giá chính xác thanh điệu. Hanzii mở trang bên ngoài.

Ví dụ TXT

```text
学习|xuéxí|học|我学习汉语。|Tôi học tiếng Trung.|Dùng với môn học.|📖|Wǒ xuéxí Hànyǔ.|Động từ
```

## Tệp triển khai Pages

Phục vụ nguyên cấu trúc tương đối gồm `index.html`, `studio.js`, `catalog.js`, `practice.js`, `speech.js`, `studio.css`, `tailwind.css`, `templates/lesson-template.json`, `schemas/lesson.schema.json` và toàn bộ `data/`. Không cần bước biên dịch. Tải trang qua HTTPS, không mở trực tiếp bằng file:// vì trình duyệt có thể chặn đọc JSON. Khi đổi lớp Tailwind, có thể tạo lại CSS bằng `npx --yes tailwindcss@3.4.17 -i base.css -o tailwind.css --minify`.

Các chức năng chưa cấu hình được đánh dấu trên trang. Chỉ cần đọc [hướng dẫn Windows](WINDOWS.md) nếu muốn tự chạy máy chủ riêng cho OCR, đồng bộ hoặc AI.

## Máy chủ cá nhân tùy chọn

Máy chủ Python cung cấp OCR, đọc tài liệu, đồng bộ và AI. Các tính năng này không chạy trên GitHub Pages thuần tĩnh. Dùng Python 3.11 hoặc mới hơn. Ví dụ trên Ubuntu với Bash

```bash
sudo apt-get update
sudo apt-get install python3-venv tesseract-ocr tesseract-ocr-chi-sim tesseract-ocr-vie antiword fonts-noto-cjk
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
tesseract --list-langs
umask 077
read -rsp 'Mã riêng do trình quản lý mật khẩu tạo: ' STUDIO_TOKEN
export STUDIO_TOKEN
export STUDIO_DB="$HOME/.boya.sqlite"
python server.py
```

Dùng mã ngẫu nhiên ít nhất 32 ký tự ASCII, lưu trong trình quản lý mật khẩu. Truy cập `http://127.0.0.1:8080/`. Nhập mã Studio khi trình duyệt yêu cầu. Hộp nhập mã có thể hiển thị ký tự, tránh chia sẻ màn hình. Không nhập khóa OpenAI ở đây. Thiếu mã, máy chủ trả 503 cho API. Mọi người biết mã đều có quyền đọc và ghi cùng một thư viện và sử dụng ngân sách AI nếu đã bật. Chỉ dùng cá nhân với tài liệu tin cậy.

**Tài liệu.** Tối đa 128 MB cho tài liệu gửi tới bộ trích xuất. Chọn tối đa 20 trang mỗi lượt. Toàn bộ tệp được gửi cho máy chủ cá nhân, chỉ các trang đã chọn được trích xuất. Trang có dưới 40 ký tự sẽ được thử OCR. Chọn Ép OCR để ưu tiên nhận dạng từ hình ảnh, kể cả khi có lớp chữ. DOCX đọc đoạn và bảng. DOC cũ cần antiword, nên chuyển sang DOCX nếu lỗi. Không xử lý ảnh nhúng trong Word. OCR cần `chi_sim` và `vie` trong danh sách ngôn ngữ. Với dòng Hán và nghĩa, máy chủ gợi ý Pinyin bằng pypinyin. Duyệt từng dòng, đặc biệt từ đa âm, bổ sung nghĩa thiếu và loại tiêu đề trước khi lưu. Không có dịch tự động miễn phí tích hợp.

**Đồng bộ iPhone và máy tính.** Chạy máy chủ ở máy luôn bật, lưu SQLite trên ổ bền vững ngoài thư mục web. Cài Tailscale trên máy chủ và iPhone, đăng nhập cùng mạng riêng, bật HTTPS trong phần DNS của Tailscale, rồi chạy `tailscale serve --bg http://127.0.0.1:8080` trên máy chủ. Dùng địa chỉ HTTPS do `tailscale serve status` hiển thị trên cả hai thiết bị. Chỉ cho thiết bị của mình truy cập. Không bật Funnel. Nếu chuyển địa chỉ, dùng JSON đã sao lưu để khôi phục lần đầu.

1. Máy có dữ liệu chọn **Đồng bộ → Tải lên**.
2. Máy còn lại sao lưu trước rồi chọn **Tải về**. Xác nhận thay dữ liệu.
3. Trước khi đổi máy, tải lên ở máy vừa học. Tải về ở máy tiếp theo trước khi chỉnh sửa. Máy chủ từ chối ghi nếu phiên bản đã đổi. Khi xung đột, sao lưu cả hai bản rồi đối chiếu thủ công. Không tự gộp.
4. SQLite giữ lịch sử bản tải lên, chưa tự xóa. Bảo vệ ổ đĩa và sao lưu định kỳ. Không dùng máy chủ mẫu làm dịch vụ nhiều người.

**AI tùy chọn, có thể phát sinh phí.** Chỉ trên máy chủ, trong cùng phiên Bash đã cấu hình mã Studio, dừng tiến trình cũ rồi chạy

```bash
read -rsp 'OpenAI API key: ' OPENAI_API_KEY
export OPENAI_API_KEY
export OPENAI_MODEL=gpt-4.1-mini
python server.py
```

Khi triển khai lâu dài, dùng kho bí mật của máy chủ. Cho phép HTTPS tới `api.openai.com`, kiểm tra quyền dùng model và ngân sách. Không đưa khóa vào Git, HTML, JavaScript hay localStorage. Chỉ văn bản gửi qua nút AI mới đi đến OpenAI, tối đa 24.000 ký tự. Tạo bài dùng văn bản đã trích, trả JSON để duyệt. Bài tập AI là văn bản trong trợ lý. Kiểm tra thủ công bằng từ 学习 (xuéxí, học), yêu cầu giải thích, tạo bài tập, sửa một câu và nhập bài. Khi thiếu khóa phải nhận thông báo cấu hình. Không gửi tài liệu riêng tư khi chưa có quyền.

## Kiểm thử

Sau bước cài máy chủ, cài Chromium ở `/usr/bin/chromium`, phông Noto CJK và hai gói ngôn ngữ OCR. Chạy `python -m pip install playwright jsonschema` rồi `python -m unittest -v`. Bộ thử tự khởi động máy chủ trên cổng tạm với SQLite riêng, không sử dụng khóa AI thật. Kiểm tra trước khi phân phối các điều khoản PyMuPDF (AGPL hoặc giấy phép thương mại).
