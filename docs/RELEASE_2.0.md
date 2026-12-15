# Boya Vocab Studio 2.0

Bản chờ duyệt thủ công. Website chính thức dùng [GitHub Pages](https://tlred27.github.io/Boya-vocabulary/) từ thư mục gốc của nhánh main. [Preview](https://tlred27.github.io/Boya-vocabulary-preview/) được quản lý ở kho riêng.

## Nội dung đã duyệt

- Bài 1 có 26 từ, bài 2 có 30 từ. Giữ nguyên 56 emoji, 224 câu ví dụ và 35 bài tập biên soạn sẵn của Preview 8ebc083.
- 11 dạng bài tự tạo hoặc biên soạn sẵn, đối chiếu đáp án khi sai, không tự đọc đáp án. Vẫn có âm thanh câu hỏi nghe viết và nghe mẫu.
- Tỷ lệ khớp dựa trên văn bản nhận diện. Thiếu văn bản thì không chấm. Âm thanh nghe lại được giữ tạm trong trình duyệt.
- Học, nhập JSON hoặc TXT, quản lý bài riêng, ôn tập và sao lưu trên trang tĩnh. OCR, AI và đồng bộ máy chủ là tùy chọn.
- [Tạo bài tiếp theo bằng ChatGPT](IMPORT_GUIDE.md).

## Trước khi duyệt

1. Xem chênh lệch trong Pull Request, xác nhận nhánh đích là TLRED27/Boya-vocabulary main. Giữ tắt tự động hợp nhất.
2. Trên từng thiết bị giữ nguyên trình duyệt, địa chỉ và hồ sơ đã học. Ghi lại số bài riêng. Nếu bản đang dùng có **Sao lưu**, tải JSON và giữ ở nơi riêng tư. Bản đầu chỉ lưu bài tự thêm ở khóa boya_custom_lessons_v1 và không có nút sao lưu. Trên Chrome máy tính có thể mở F12 → Application → Local Storage → https://tlred27.github.io rồi sao chép giá trị của riêng khóa này ra tệp văn bản riêng. Không xóa hoặc sửa giá trị.
3. Tag [pre-studio-2.0](https://github.com/TLRED27/Boya-vocabulary/tree/pre-studio-2.0) trỏ tới 5fe09a1. Tag chỉ giữ mã nguồn. Bài cá nhân và lịch ôn nằm trên từng thiết bị.

## Cập nhật sau khi chủ kho xác nhận

1. Trên GitHub chọn **Merge pull request** rồi **Confirm merge**. Ưu tiên tạo merge commit để có thể hoàn tác bằng nút Revert. Không đổi nguồn Pages.
2. Chờ **Actions → pages build and deployment** thành công đúng commit mới. Truy cập địa chỉ chính thức, tải lại bằng Ctrl + F5 trên Windows hoặc tải lại tab Safari. Không xóa dữ liệu trang web.
3. Kiểm tra không có nhãn Preview, hai bài chung, bài cá nhân, emoji, một câu sai và phần giải thích. Tải lại sau một lượt ôn. Kiểm tra **Sao lưu**, thử **Khôi phục** trong hồ sơ thử riêng vì thao tác này thay thế dữ liệu hiện tại. Nếu thiếu bài hoặc có cảnh báo khóa ghi, dừng nhập và khôi phục, giữ nguyên bộ nhớ để kiểm tra.
4. Bản 2.0 ưu tiên boya_studio_v2 nếu đã có. Khi chưa có, ứng dụng đọc bài v1 và giữ khóa cũ. Dữ liệu Preview dùng tiền tố preview_ và không tự chuyển sang bản chính. Hai trang cùng miền nên đây là tách khóa lưu trữ, không phải ranh giới bảo mật. Không nhập sao lưu Preview vào bản chính nếu muốn giữ thư viện chính hiện có.

## Quay lại phiên bản cũ

1. Sao lưu bản 2.0 trên từng thiết bị nếu trang còn mở được. Giữ riêng cả bản sao lưu trước cập nhật.
2. Mở Pull Request đã hợp nhất → **Revert** → **Create pull request**. Kiểm tra chênh lệch và chỉ hợp nhất PR hoàn tác sau khi duyệt. Nếu có thay đổi khác sau phát hành hoặc không thấy Revert, tạo nhánh khôi phục từ main, hoàn tác riêng merge commit bằng git revert -m 1 với đúng mã commit hợp nhất, xử lý xung đột và tạo PR. Không ép ghi nhánh main.
3. Đợi Pages thành công rồi kiểm tra lại URL chính thức. Nếu chưa có thay đổi nào khác, nội dung phục hồi phải khớp tag pre-studio-2.0.
4. Bản cũ chỉ thấy dữ liệu v1. Không xóa khóa v2. Không nhập bản sao v2 vào trình nhập TXT cũ. Nếu thêm bài trong lúc quay lui, cần đối chiếu và nhập các bài mới đó khi trở lại 2.0 vì khóa v2 đã tồn tại.

## Giới hạn chuyển tiếp sang 2.1

- Chrome có thể thu âm nhưng dịch vụ nhận diện không trả văn bản cho từ đơn âm tiết.
- Safari trên iPhone 14 Pro Max đôi khi chỉ nhận diện lần đầu dù đã bật Siri và cho phép micro.

Hai vấn đề chưa được sửa trong đợt này. Xem [kế hoạch 2.1](../PLAN.md). Kiểm thử mô phỏng và micro ảo không xác nhận độ chính xác trên thiết bị thật.
