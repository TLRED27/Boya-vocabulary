# Nhập và quản lý bài học

## Từ PDF đến bài 3

1. Đính kèm PDF, [mẫu hoàn chỉnh](../templates/lesson-template.json) và [schema](../schemas/lesson.schema.json) vào ChatGPT. Dùng [câu lệnh chuẩn](CHATGPT_PROMPT.md) với dòng đầu là `SỐ BÀI = 3`. Với bài 4 chỉ đổi số thành 4.
2. Đối chiếu thứ tự từ và số trang. Gửi tệp kết quả cho Codex kèm yêu cầu dưới đây. Không cần nhập từng từ, mua OpenAI API hay cài phần mềm máy chủ.
3. Sau khi phiên bản chứa thay đổi được triển khai lên GitHub Pages, tải lại trang trên Windows và iPhone. Nút **Thư viện GitHub** liệt kê các bài chung. Đẩy commit lên nhánh phát triển chưa thay đổi trang chính thức.

> Hãy kiểm tra JSON tôi gửi theo schemas/lesson.schema.json, rà trùng, ID, thứ tự, nguồn, Pinyin, bản dịch và bài tập. Giữ ID của mục cũ. Thêm đúng tệp vào data/ và cập nhật data/lessons.json. Nếu thiếu dữ liệu, báo rõ mục cần xác nhận. Kiểm thử trang tĩnh và tiến độ cũ. Commit và đẩy lên feature/boya-studio-2. Không merge, không phát hành.

## Nhập trên trình duyệt

Chọn **Thêm bài** rồi chọn JSON UTF-8 hoặc dán vào ô nhập. Chọn **Kiểm tra và xem trước từng mục**. Mở từng dòng chi tiết để xem ngữ cảnh, câu, cụm từ, so sánh, lỗi và bài tập. Sửa JSON ngay trong ô và kiểm tra lại. Chỉ bấm **Lưu & Tạo bài luyện tập** khi muốn thêm bài mới vào trình duyệt này. Không có thao tác ghi GitHub từ trình duyệt.

Nếu cùng `lessonId`, ứng dụng không thêm bản thứ hai. Xem số ID giữ lại, thêm, bỏ và chữ được sửa. Bấm **Cập nhật theo ID** rồi xác nhận để thay toàn bài trên thiết bị. Đây là thay thế nội dung, không phải ghép một vài từ. Lưu một bản sao trước, nhất là khi có từ sắp bị bỏ. Mục không còn trong bài sẽ không hiện để học. Hồ sơ theo ID vẫn được giữ. Đừng đổi một ID cũ thành từ khác.

**TXT cũ** vẫn được đọc theo dòng, ít nhất ba cột. Ví dụ

```text
学习|xuéxí|học|我学习汉语。|Tôi học tiếng Trung.|Dùng trước môn học.|📖|Wǒ xuéxí Hànyǔ.|Động từ
```

CSV đơn giản, mảng JSON cũ và bài `boya-2` vẫn có thể nhập cục bộ. Những định dạng này không bảo đảm có đầy đủ thông tin nâng cao. Với TXT, trường theo thứ tự là chữ Hán, Pinyin, nghĩa, ví dụ, dịch ví dụ, cách dùng, emoji, Pinyin ví dụ, từ loại. Bài đơn giản bỏ qua từ trùng khi thêm. Với bài chuẩn, phải sửa trùng trước khi lưu. Khi chỉ có TXT để phát hành, gửi cho Codex để chuyển đổi và xác nhận thông tin còn thiếu.

## Cập nhật, xuất và khôi phục

- **Quản lý bài → Xuất bài JSON** dành cho bài có cấu trúc mới. Dùng tệp này để nhờ ChatGPT sửa, giữ nguyên các ID. Bài chưa đủ trường cần bổ sung trước khi xuất chuẩn. Dùng **Sao lưu** để giữ cả dữ liệu dạng cũ.
- **Sao lưu** chứa thư viện và lịch sử, không dùng làm tệp phát hành. **Khôi phục** thay dữ liệu cá nhân sau xác nhận. Dùng hồ sơ trình duyệt khác để thử bản sao. **Quản lý bài → Khôi phục bản trước lần sửa gần nhất** giữ một bước hoàn tác.
- Tiến độ gồm số đúng, sai, cấp độ và hạn ôn. Phiên bản cũ dùng chữ Hán làm khóa. Ứng dụng chuyển các mục khớp sang ID của từ, không sửa khóa lưu v1. Tiến độ riêng không tự đi theo GitHub Pages. Giữ nguyên tên miền, giao thức, cổng và hồ sơ trình duyệt hoặc xuất bản sao trước khi chuyển.
- Khi bài mới trên GitHub trùng ID bài riêng, bản phát hành được mở mặc định và có thể mở lại bản riêng qua **Thư viện GitHub**. Khi phiên bản nguồn thay đổi, một bản cá nhân được giữ cho mỗi bài, không có lịch sử vô hạn. Bài chung đã ẩn có thể hiện lại. Hãy sao lưu nếu muốn giữ nhiều phiên bản.
- **11 dạng bài** cho phép chọn soạn sẵn, tự tạo hoặc cả hai. Bốn tab luyện cũ và Ôn tập vẫn có. Chọn dạng phù hợp dữ liệu. Tự sinh bài phân biệt cần từ so sánh, xếp câu cần câu có thể tách, nghe cần giọng Trung của trình duyệt. Chấm dịch theo mẫu và đáp án thay thế, không đánh giá ngữ nghĩa tự do.

## Hợp đồng tệp cho Codex

Một bài dùng `format: "boya-3"`. Xem [mẫu](../templates/lesson-template.json) và [schema Draft 2020-12](../schemas/lesson.schema.json). Tiêu đề danh mục và trường `title` trong tệp phải giống hệt nhau. Tên bài có Hán tự đặt trong `name` kèm Pinyin và dịch. Các trường tiếng Việt không chứa chữ Hán. `source` ghi sách, số bài, trang. `order` quy định thứ tự hiển thị, không dùng thay ID.

Thêm `data/lesson-03.json` với `lessonId` là `boya-03`, rồi thêm một phần tử vào **cuối mảng** [data/lessons.json](../data/lessons.json). Dưới đây là ví dụ cấu trúc. Thay tiêu đề bằng tiêu đề thực đã xác minh.

```json
{"id":"boya-03","file":"lesson-03.json","title":"Bài 3 · Tiêu đề tiếng Việt"}
```

Không chỉnh HTML. Không thêm tệp mẫu vào danh mục. Tên tệp tương đối dạng `lesson-03.json`, không có đường dẫn cha. ID từ và bài tập phải bắt đầu bằng ID bài và gạch nối, ví dụ `boya-03-w001` và `boya-03-q001`. Không tái sử dụng ID đã cấp. Khi sửa, giữ nguyên ID ngay cả khi đổi chữ Hán hoặc sắp xếp lại mục. Giữ thứ tự từ theo giáo trình và lưu nghĩa bổ sung vào các cách dùng thay vì lặp từ.

Schema kiểm tra cấu trúc. Trình duyệt kiểm tra tiếp tiền tố ID, mục trùng, tham chiếu, phương án đúng, câu ghép và ví dụ lặp. Lỗi `words[0]` chỉ mục đầu tiên. Kiểm tra tự động không thể chứng minh phiên âm đúng từng âm tiết, chữ giản thể, ngữ pháp, dịch thuật hoặc độ chính xác của nguồn. Phải đối chiếu với PDF trước khi phát hành. Không đưa PDF, bản sao cá nhân hay khóa bí mật vào GitHub.

Nếu tệp hoặc danh mục lỗi, trang báo lỗi tải thư viện trước khi ghi vào bộ nhớ. Sửa tệp nguồn, kiểm thử và tải lại, không xóa dữ liệu trình duyệt. Bộ kiểm thử trang tĩnh dành cho người phát triển là `python -m unittest -v test_pages`. Không cần chạy lệnh này để học trên Pages.

## Hình minh họa

Trong JSON dùng một trường tùy chọn như `"emoji": "📔"` trong từng từ. Chọn một emoji theo nghĩa trong bài, không dùng URL ảnh. TXT đặt emoji ở cột thứ bảy, ví dụ `书 | shū | sách | | | | 📚`. Tệp cũ vẫn đọc được. Khi thiếu emoji, ứng dụng tra bảng cũ và một số nghĩa Việt khớp chính xác. Dấu ❔ cho biết cần bổ sung qua **Quản lý bài → chọn từ → Biểu tượng → Lưu từ**.

Trước khi phát hành, Codex cần đối chiếu từng emoji với nghĩa trong bài, bổ sung mục thiếu, kiểm tra hiển thị sáng/tối và giữ nguyên ID khi cập nhật.

## Kiểm tra trước khi đề xuất cập nhật website 2.0

- Dùng [mẫu boya-3](../templates/lesson-template.json) để xem hai cách dùng, ngữ cảnh, cụm từ, cấu trúc, từ dễ nhầm, lỗi theo ngữ cảnh, emoji, 11 dạng bài và đáp án thay thế. Mỗi cách dùng có ít nhất hai ví dụ riêng. Các trường tiếng Trung đi cùng Pinyin có dấu và nghĩa Việt.
- Gửi Codex tệp JSON của riêng bài mới. Đề nghị kiểm tra schema, thứ tự từ theo nguồn, emoji theo nghĩa, mọi bộ ba và ID, nhập thử, xuất lại, kiểm tra phản hồi khi chọn sai và xác nhận tiến độ cũ sau tải lại. Chỉ đưa JSON bài học và danh mục vào thay đổi nội dung. Không gửi bản sao dữ liệu cá nhân làm tệp bài học.
- Sau khi 2.0 được hợp nhất, tạo nhánh mới từ main mới nhất cho mỗi đợt bổ sung bài. Duyệt qua Pull Request trước khi cập nhật Pages. [Quy trình phát hành và quay lui](RELEASE_2.0.md).

### Gợi ý khi dịch Việt → Trung

Dùng mẫu `templates/lesson-template.json`. Ví dụ với câu “Tối nay tôi viết nhật ký”, có thể thêm vào bài tập `translation` trường sau cùng với `related` trỏ đến ID mục từ nhật ký.

```json
"hints": [{"cn":"写日记","pinyin":"xiě rìjì","vi":"viết nhật ký"}]
```

Mỗi gợi ý cần đủ chữ Hán, Pinyin có dấu và nghĩa theo câu. Tránh tiết lộ cả đáp án. Với boya-3 cũ thiếu gợi ý, trang tìm từ qua `related`, đối chiếu với câu mẫu và dùng dữ liệu của bài. Nếu đề yêu cầu dịch đúng một từ, trang che chữ trong cụm minh họa. Nếu thiếu dữ liệu phù hợp, hãy bổ sung gợi ý theo mẫu rồi nhập lại. Ba lựa chọn ẩn được nhớ riêng trên từng trình duyệt. Khi ẩn toàn bộ, hai lựa chọn còn lại vẫn được giữ.

### Luyện nói trong phần Ôn tập

Chọn Dạng 5, chọn cấp độ và số câu, sau đó nhấn **Lượt mới**. Nếu ít câu hơn mức chọn, ứng dụng dùng số câu có sẵn. Khi luyện hỗn hợp, các cấp độ được xen kẽ. Nhấn micro, đợi “Đang nghe…” rồi trả lời bằng tiếng Trung. Bấm kết thúc hoặc chờ trình duyệt dừng. Có thể bật ghi âm trước khi nói để nghe lại nếu thiết bị hỗ trợ đồng thời hai thao tác. Bản ghi tạm mất khi chuyển câu hoặc thử lại.

Với boya-3, cấp độ 1 dùng cụm từ, cấp độ 2 dùng câu ví dụ và bài dịch. Cấp độ 3 ưu tiên các bài tập `translation` có trường tùy chọn sau.

```json
{
  "speaking": {
    "prompt": "Bạn cùng phòng hỏi dự định tối nay. Hãy nói rằng bạn muốn viết nhật ký.",
    "alternatives": [
      {"cn":"今晚我打算写日记。","pinyin":"Jīnwǎn wǒ dǎsuàn xiě rìjì.","vi":"Tối nay tôi định viết nhật ký."}
    ]
  }
}
```

Câu mẫu và phương án dịch có sẵn cũng được chấp nhận. Phương án trong `speaking` chỉ bổ sung cho luyện nói. Nếu bài cũ thiếu tình huống, ứng dụng dùng ngữ cảnh và ví dụ của cách dùng để luyện có hướng dẫn. Dữ liệu tối giản thiếu ví dụ có thể không đủ cho mọi cấp độ.

Web Speech API cần trình duyệt hỗ trợ, quyền micro và có thể cần kết nối mạng. Trình duyệt có thể gửi âm thanh cho dịch vụ nhận diện. Website chỉ lưu thứ tự câu, lựa chọn lượt và kết quả trên trình duyệt, không lưu âm thanh hoặc bản chép lời trong tiến độ. Mỗi câu tính theo lần trả lời có kết quả gần nhất khi bấm **Câu tiếp theo**. Bỏ qua và lỗi micro không tính vào tỷ lệ. Kết quả văn bản tách riêng. Tỷ lệ khớp chỉ so nội dung chữ với mẫu gần nhất, không đánh giá phát âm hay thanh điệu.
