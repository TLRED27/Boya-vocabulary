# Tùy chọn nâng cao trên Windows 10 và iPhone

**Học trên GitHub Pages hoặc nhập JSON không cần cài đặt.** Xem [hướng dẫn ChatGPT](docs/IMPORT_GUIDE.md). Các bước dưới đây dành cho người muốn tự chạy bản phát triển, OCR, đồng bộ riêng hoặc AI.

## Chạy thử trên máy tính

1. [Tải ZIP nhánh phát triển](https://github.com/TLRED27/Boya-vocabulary/archive/refs/heads/feature/boya-studio-2.zip). Đăng nhập GitHub nếu cần. Chọn **Extract All** và mở thư mục có `index.html`. Dùng một hồ sơ trình duyệt riêng để thử. Không chép đè thư mục website đang chạy.
2. Cài [Python 3.12 x64 cho Windows](https://www.python.org/downloads/windows/) có Python Launcher. Mở Command Prompt và kiểm tra `py -3.12 --version`.
3. Nếu chỉ học, nhập JSON, xuất và khôi phục dữ liệu, mở Command Prompt trong thư mục trên và chạy `py -3.12 -m http.server 8090 --bind 127.0.0.1`. Truy cập **http://127.0.0.1:8090/**. Cổng này chỉ dành cho trang tĩnh trên máy tính. Bỏ qua bước này nếu cần OCR hoặc đồng bộ.
4. Để dùng OCR, cài [Tesseract cho Windows theo hướng dẫn dự án](https://tesseract-ocr.github.io/tessdoc/Installation.html) vào `C:\Program Files\Tesseract-OCR`. Trong phần ngôn ngữ bổ sung, chọn Chinese Simplified và Vietnamese. Nếu thiếu, tải [chi_sim.traineddata](https://github.com/tesseract-ocr/tessdata_fast/raw/main/chi_sim.traineddata) và [vie.traineddata](https://github.com/tesseract-ocr/tessdata_fast/raw/main/vie.traineddata) vào thư mục `tessdata` cạnh `tesseract.exe`. Chạy `"C:\Program Files\Tesseract-OCR\tesseract.exe" --list-langs` và kiểm tra đủ `chi_sim`, `vie`. DOCX không cần Tesseract. Với DOC cũ, nên mở trong Word và lưu thành DOCX.
5. Nhấp đúp **setup.bat** một lần. Tệp tạo môi trường Python riêng và cài các gói trong requirements.txt. Chạy lại khi danh sách gói thay đổi. Nếu báo không tìm thấy py, cài lại Python Launcher. Nếu OCR chưa có, các tính năng khác vẫn dùng được.
6. Nhấp đúp **start.bat**. Tạo mật khẩu Studio ngẫu nhiên từ trình quản lý mật khẩu, ít nhất 32 ký tự ASCII, không có khoảng trắng đầu/cuối. Dán vào cửa sổ lệnh rồi nhấn Enter, ký tự không hiện khi nhập. Đây là mật khẩu máy chủ riêng, tuyệt đối không dùng khóa OpenAI. Nếu đã đặt biến môi trường STUDIO_TOKEN thì ứng dụng dùng biến đó.
7. Đợi thông báo máy chủ sẵn sàng và mở **http://127.0.0.1:8080/**. Khi trình duyệt hỏi mã Studio, nhập cùng mật khẩu. Hộp thoại trình duyệt có thể hiện ký tự, tránh chia sẻ màn hình. Nếu cổng đã bận, kiểm tra tiến trình đang dùng cổng trước khi chạy lại. Dừng bằng Ctrl+C. Giữ cửa sổ mở trong lúc dùng.
8. SQLite lưu tại `%USERPROFILE%\.boya.sqlite`. Chỉ đưa dữ liệu lên SQLite khi chọn **Đồng bộ → Tải lên**. Không chia sẻ thư mục cá nhân hoặc tệp SQLite. Không đặt khóa vào hai tệp BAT. Không cần OpenAI để học, OCR, nhập từ ChatGPT hay đồng bộ.

## Dùng thử trên iPhone qua mạng riêng

- Cài Tailscale trên máy chạy backend và iPhone. Đăng nhập cùng mạng riêng, giới hạn quyền truy cập cho thiết bị cá nhân. Chạy start.bat trước.
- Trong PowerShell khác, chạy `tailscale serve --bg http://127.0.0.1:8080`. Nếu Tailscale yêu cầu, bật HTTPS cho mạng riêng. Xem địa chỉ bằng `tailscale serve status`. Mở đúng đường dẫn HTTPS này trên Safari và máy tính. Không mở cổng router và không bật Funnel. Để dừng chia sẻ qua cổng mặc định dùng `tailscale serve --https=443 off` nếu đây là dịch vụ bạn vừa tạo.
- Địa chỉ 127.0.0.1 trên điện thoại chỉ đến chính điện thoại. Tên miền hoặc cổng mới có bộ nhớ trình duyệt riêng. **Sao lưu trước khi đổi địa chỉ.** Có thể chuyển JSON qua iCloud Drive, rồi dùng Khôi phục. Cách này không tự gộp hai bản.
- Thử giọng Trung và cho phép micro trong Safari. Nếu trình duyệt thiếu nhận dạng tiếng nói, vẫn có thể học qua văn bản. Tính năng nghe và chấm phát âm phụ thuộc giọng hệ thống và hỗ trợ Web Speech.
- Cách chạy thử này cần máy Windows bật trong phiên dùng. Không nên dùng máy Windows 10 làm máy chủ Internet công cộng.

## Dùng lâu dài khi tắt PC

**Không thuê máy chủ** nếu chỉ cần học. Dùng một bản tĩnh trên địa chỉ thử riêng và chuyển tệp sao lưu JSON qua iCloud Drive. Chỉ đưa các tệp web được liệt kê trong README lên dịch vụ tĩnh. Không đưa PDF, bản sao cá nhân, mật khẩu hay SQLite lên đó. Không có OCR hoặc đồng bộ máy chủ ở chế độ này.

**Đề xuất nếu cần OCR và đồng bộ** là thuê một VPS Linux nhỏ có ổ lưu bền vững, tối thiểu khoảng 2 GB RAM để bắt đầu thử OCR từng trang. Kiểm tra giá gói, dung lượng và phí sao lưu trước khi đăng ký. Chạy cùng backend bằng tài khoản không có quyền quản trị, dùng Tailscale Serve trên VPS thay cho PC. Không cần đổi tên miền chính. Chưa tạo VPS hay đăng ký dịch vụ nào.

1. Theo mục cài Linux trong README, đặt mã và .venv tại `/opt/boya`, tạo người dùng hệ thống `boya` và thư mục `/var/lib/boya` chỉ người dùng đó được ghi.
2. Tạo `/etc/boya.env` chỉ root đọc (quyền 600), với hai dòng `STUDIO_DB=/var/lib/boya/studio.sqlite` và `STUDIO_TOKEN=` theo sau là mật khẩu ngẫu nhiên. Không lưu tệp này trong Git. Có thể bỏ qua OPENAI_API_KEY.
3. Lưu cấu hình dưới đây ở `/etc/systemd/system/boya.service`.

```ini
[Unit]
Description=Boya Studio
After=network.target

[Service]
User=boya
WorkingDirectory=/opt/boya
EnvironmentFile=/etc/boya.env
ExecStart=/opt/boya/.venv/bin/python server.py
Restart=on-failure
UMask=0077
NoNewPrivileges=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
```

4. Chạy `sudo systemctl daemon-reload`, `sudo systemctl enable --now boya` và `sudo systemctl status boya`. Cấu hình Tailscale Serve như trên với VPS. Dùng cùng URL HTTPS trên hai thiết bị. Sao lưu SQLite trước nâng cấp. Đây là hệ thống một người dùng, ai có mã và quyền mạng đều có thể đọc và ghi toàn bộ thư viện. Không triển khai cho nhiều học viên chung một mã.
