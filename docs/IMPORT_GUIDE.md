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

## Hình minh họa từ vựng

Ở bảng từ vựng, chọn **Minh họa → Hình ảnh**, **Emoji** hoặc **Ẩn cả hai**. Nhấn ảnh để phóng to. Khi tự nhẩm bằng cách ẩn Pinyin hoặc nghĩa, thẻ cũng ẩn minh họa. Ảnh chỉ xuất hiện trong bảng từ vựng. Ảnh thiếu hoặc tải lỗi sẽ trở về emoji, kể cả với dữ liệu cũ. TXT đặt emoji ở cột thứ bảy, ví dụ `书 | shū | sách | | | | 📚`.

### Chuẩn bị trong ChatGPT Project

Thay các bản cũ của `CHATGPT_PROMPT.md`, `IMPORT_GUIDE.md`, `lesson.schema.json` và `lesson-template.json`. Dùng hướng dẫn cố định cuối tài liệu cho mọi bài mới. Với từng từ, giữ emoji và viết `imagePrompt` tả cảnh cụ thể đúng nghĩa. Khi chưa có tệp ảnh thật, chỉ cần hai trường này. Khi có ảnh, bổ sung `image` và `imageAlt`. Ví dụ phần dữ liệu của mục từ đầu bài 1 như sau.

```json
{
  "id": "boya-01-w001",
  "emoji": "🏬",
  "imagePrompt": "Hai người bạn xách túi mua sắm đi giữa trung tâm thương mại có thang cuốn và cửa hàng quần áo.",
  "image": "assets/vocabulary/lesson-01/boya-01-w001.webp",
  "imageAlt": "Hai người bạn đi mua sắm giữa trung tâm thương mại có thang cuốn."
}
```

Mỗi ảnh tĩnh WebP 640 × 360 px, tỷ lệ 16:9, mục tiêu 30–80 KB, tối đa 80.000 byte. Nén từ ảnh gốc, không đổi đuôi PNG hoặc JPEG thành WebP. Thư mục lấy từ `source.lesson` với ít nhất hai chữ số. Tên tệp luôn là ID bất biến của từ cộng `.webp`. Đảo thứ tự từ không làm đổi tên. Không chèn chữ, logo hay watermark. Không dùng URL ngoài, đường dẫn tuyệt đối hay Base64. Soát bằng mắt từng ảnh với nghĩa và cách dùng, đặc biệt từ đa âm và từ trừu tượng.

### Nhập trên trình duyệt

1. Mở **Thêm bài**. Chọn tệp JSON boya-3 hoặc dán nội dung.
2. Mở **Thêm bộ ảnh WebP sau khi chọn JSON**. Chọn đồng thời các ảnh đã đặt tên theo ID. Không cần chọn đủ ảnh của cả bài.
3. Kiểm tra ảnh cạnh chữ Hán và nghĩa. Sửa mô tả tiếng Việt để đọc đúng nội dung ảnh. Xem danh sách từ chưa chọn ảnh. Đánh dấu đã đối chiếu khi ảnh thực sự phù hợp.
4. Lưu bài. Với bài đã tồn tại, xem trước rồi chọn **Cập nhật theo ID**. Khi thay JSON, chọn lại bộ ảnh. Nếu chỉ muốn nhập JSON, bấm **Bỏ chọn ảnh**.

Website lưu tệp ảnh cục bộ trong bộ nhớ đệm của trình duyệt qua HTTPS. Preview tách biệt với bản chính thức. Bản sao lưu JSON và đồng bộ chỉ chứa mô tả và đường dẫn. Hãy giữ các tệp WebP gốc để nhập lại sau khi trình duyệt dọn bộ nhớ hoặc khi đổi thiết bị. Nếu không có ảnh trên thiết bị hoặc máy chủ, ứng dụng dùng emoji.

### Tích hợp hình ảnh vào GitHub

Chỉ cần gửi Codex tệp JSON và yêu cầu thêm bài vào kho. Theo [AGENTS.md](../AGENTS.md), Codex tự kiểm tra nghĩa, bổ sung imagePrompt bị thiếu, tạo ảnh AI cho từng từ còn thiếu, xem lại và tối ưu WebP. Nếu có sẵn ảnh đạt yêu cầu, Codex giữ nguyên. Khi hết hạn mức, Codex lưu phần đã làm và báo các ID còn thiếu. Nhập cục bộ trong trình duyệt vẫn dùng emoji nếu chưa có tệp ảnh. Dùng [image-manifest.json](../assets/vocabulary/image-manifest.json) để tìm các mục `missing`. Ghép chỉ dẫn chung trong `style` với nội dung `prompt` của từng mục khi tạo ảnh. Không cần tải danh sách này để học.

Người tích hợp đưa ảnh vào đường dẫn `file` tương ứng, cập nhật `image` và `imageAlt` của đúng từ. Đối chiếu từng ảnh với ngữ cảnh, kiểm tra các tệp thay đổi rồi chạy `python vocabulary_images.py --write` để kiểm tra ảnh và cập nhật danh sách. Dùng `python vocabulary_images.py` để phát hiện danh sách cũ, tệp thiếu, sai ID, sai định dạng, kích thước, dung lượng, ảnh trùng hoặc ảnh chưa liên kết. Chạy `python -m unittest -v test_images test_pages` trước khi đưa lên Preview. Người học trên GitHub Pages không cần cài đặt công cụ này.

## Kiểm tra trước khi đề xuất cập nhật website 2.0

- Dùng [mẫu boya-3](../templates/lesson-template.json) để xem hai cách dùng, ngữ cảnh, cụm từ, cấu trúc, từ dễ nhầm, lỗi theo ngữ cảnh, emoji, 11 dạng bài và đáp án thay thế. Mỗi cách dùng có ít nhất hai ví dụ riêng. Các trường tiếng Trung đi cùng Pinyin có dấu và nghĩa Việt.
- Gửi Codex tệp JSON của riêng bài mới. Đề nghị kiểm tra schema, thứ tự từ theo nguồn, emoji theo nghĩa, mọi bộ ba và ID, nhập thử, xuất lại, kiểm tra phản hồi khi chọn sai và xác nhận tiến độ cũ sau tải lại. Kèm WebP, đường dẫn và danh sách ảnh cập nhật nếu đã có ảnh. Không gửi bản sao dữ liệu cá nhân làm tệp bài học.
- Sau khi 2.0 được hợp nhất, tạo nhánh mới từ main mới nhất cho mỗi đợt bổ sung bài. Duyệt qua Pull Request trước khi cập nhật Pages. [Quy trình phát hành và quay lui](RELEASE_2.0.md).

### Gợi ý khi dịch Việt → Trung

Dùng mẫu `templates/lesson-template.json`. Ví dụ với câu “Tối nay tôi viết nhật ký”, có thể thêm vào bài tập `translation` trường sau cùng với `related` trỏ đến ID mục từ nhật ký.

```json
"hints": [{"cn":"写日记","pinyin":"xiě rìjì","vi":"viết nhật ký"}]
```

Mỗi gợi ý cần đủ chữ Hán, Pinyin có dấu và nghĩa theo câu. Tránh tiết lộ cả đáp án. Với boya-3 cũ thiếu gợi ý, trang tìm từ qua `related`, đối chiếu với câu mẫu và dùng dữ liệu của bài. Nếu đề yêu cầu dịch đúng một từ, trang che chữ trong cụm minh họa. Nếu thiếu dữ liệu phù hợp, hãy bổ sung gợi ý theo mẫu rồi nhập lại. Ba lựa chọn ẩn được nhớ riêng trên từng trình duyệt. Khi ẩn toàn bộ, hai lựa chọn còn lại vẫn được giữ.

## Dạng 5 · Hội thoại tương tác

Cập nhật bốn tệp trong ChatGPT Project gồm `CHATGPT_PROMPT.md`, `IMPORT_GUIDE.md`, `lesson.schema.json` và `lesson-template.json`. Thay bản cũ để tránh hướng dẫn mâu thuẫn. Thêm câu sau vào hướng dẫn cố định của Project.

> Khi tôi yêu cầu tạo bài Boya, luôn thực hiện toàn bộ CHATGPT_PROMPT.md với số bài tôi yêu cầu. Xuất boya-3 theo lesson.schema.json và lesson-template.json, gồm cả dialogues với tối thiểu một hội thoại nguyên tác, đúng 20 cặp Ryan và Lucia. Báo cáo riêng mức bao phủ từ vựng trong lời Lucia. Luôn tạo imagePrompt bằng tiếng Việt và giữ emoji dự phòng cho từng từ. Chỉ thêm image và imageAlt khi có ảnh WebP thật đã đối chiếu ID và ngữ cảnh.

Dữ liệu hội thoại nằm trong chính JSON bài học. Mỗi phần tử của `dialogues` có ID, tên, bối cảnh và danh sách `turns`. Mỗi phần tử của `turns` chứa lời Ryan và phần Lucia. Xem mẫu 20 cặp trong bài về cuốn nhật ký thất lạc. Có thể thêm hội thoại thứ hai với ID mới. Giữ nguyên ID khi chỉnh câu chữ. Nếu thay nội dung hoặc thứ tự vai bằng một câu chuyện khác, cấp ID mới để tách tiến độ.

Bài boya-3 cũ vẫn hợp lệ khi thiếu `dialogues`. Website sẽ thông báo chưa có nội dung Dạng 5. Trường `speaking` của Preview cũ được bảo lưu khi đọc bài, không chuyển thành hội thoại. Khi cập nhật bài đã nhập, gửi đủ dữ liệu và giữ các ID từ. Sao lưu trước khi thay bài.

1. Chọn bài, mở Ôn tập, chọn Dạng 5. Chọn Dễ, Trung bình hoặc Khó rồi tùy chỉnh riêng hỗ trợ Ryan và Lucia. Chọn tốc độ trước khi nghe.
2. Nhấn loa cạnh Ryan. Sau khi nghe xong, xem yêu cầu tiếng Việt, nhấn micro và nói tiếng Trung. Nếu không phát được, thử lại hoặc đọc và xác nhận. Nhấn nút dừng nếu cần.
3. Xem kết quả, nói lại, nghe mẫu hoặc tiếp tục. Chọn bỏ qua khi muốn đi tiếp mà không tính câu vừa trả lời. Mỗi lượt giữ kết quả lần trả lời có nội dung gần nhất. Xem hoặc nghe mẫu trước lần trả lời đầu được ghi nhận riêng.
4. Cuối hội thoại, lọc các lượt cần ôn để xem lại theo cặp. Chọn luyện lại toàn bộ để bắt đầu lại hội thoại này. Tỷ lệ chấp nhận là số lượt nói khớp hoàn toàn chia cho số lượt có kết quả bằng giọng nói. Không tính văn bản, lỗi kỹ thuật hay lượt bỏ qua vào mẫu số. Điểm gần khớp chỉ so văn bản với câu gần nhất, không xác nhận nghĩa hoặc chất lượng phát âm.

Trình duyệt lưu lịch sử câu trả lời, tiến độ và cài đặt hội thoại trên thiết bị theo môi trường. Dữ liệu này tách khỏi tệp bài học, sao lưu từ vựng và đồng bộ. Bản ghi âm không được đưa lên GitHub. Web Speech API tùy trình duyệt có thể chuyển âm thanh đến dịch vụ nhận diện của nhà cung cấp. Nếu thiết bị không hỗ trợ, dùng ô trả lời bằng văn bản.
