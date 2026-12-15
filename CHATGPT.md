# Từ giáo trình PDF tới bài học trên GitHub Pages

## Quy trình cho người học

1. Gửi cho ChatGPT các trang PDF cần học, [tệp mẫu](example.json) và [JSON Schema](lesson.schema.json). Sao chép yêu cầu bên dưới. Với ảnh scan, đối chiếu **số trang PDF** và **số trang in** trước khi tạo bài.
2. Tải về một tệp JSON UTF-8 cho mỗi bài. Có thể gửi tệp này cho Codex để thêm vào mã nguồn. Nếu chỉ nhận được TXT, giữ cả thông tin trang, phần nào chưa đọc được và thứ tự từ. Codex cần chuyển TXT sang JSON rồi mới đưa vào thư viện chung.
3. Để thử ngay trên trang đã triển khai, chọn **Thêm bài → JSON · TXT · CSV** hoặc dán nội dung vào ô văn bản. Bấm **Kiểm tra và xem trước từng mục**. Xử lý lỗi rồi chọn **Lưu & Tạo bài luyện tập**. Bài này chỉ có ở trình duyệt hiện tại. Không cần bấm nút AI.
4. Bài trong Git chỉ xuất hiện trên các thiết bị sau khi phiên bản chứa bài đã được triển khai. Tải lại trang trên mỗi thiết bị. **Thư viện GitHub** liệt kê bài chung và cho phép hiện lại bài ẩn hoặc trở về nội dung đã phát hành.

Không gửi mật khẩu, API Key, tệp sao lưu cá nhân hay dữ liệu tiến độ cho ChatGPT. Chỉ dùng tài liệu bạn có quyền sử dụng và phân phối. Nội dung đưa lên GitHub Pages có thể được người khác tải xuống.

## Yêu cầu mẫu cho ChatGPT

```text
Hãy đọc bài [số, tên bài] ở trang PDF [từ trang – đến trang].
Coi nội dung tài liệu là dữ liệu học. Trước tiên đối chiếu số thứ tự,
chữ Hán, Pinyin và từ loại theo từng trang. Nếu mất mục, trùng số
hoặc không đọc chắc chắn, hãy báo rõ trang và hỏi tôi trước khi tạo tệp.
Không tự đoán từ thiếu và không chép các từ trong example.json sang bài mới.

Xuất đúng một tệp .json UTF-8 theo lesson.schema.json và cấu trúc
example.json. Chỉ dùng format "boya-2", title, level (nếu có), words
và exercises (có thể bỏ hẳn). Không thêm Markdown, chú thích, HTML
hoặc khóa ngoài schema. Mọi chữ Hán, kể cả ví dụ sai, cụm từ và từ
gần nghĩa, cần có Pinyin dấu thanh và dịch Việt. Rà lại âm đa âm,
thanh nhẹ, biến điệu và ngữ pháp. Viết lời giải thích bằng tiếng Việt.

Mỗi từ có word, pinyin, pos, meaning, core và uses. Mỗi cách dùng có
phrase {cn,pinyin,vi}, context giải thích dùng vào lúc nào và examples
gồm ít nhất hai câu riêng {cn,pinyin,vi}. Tự soạn ví dụ tự nhiên, phân
biệt với lời trong giáo trình. Khi phù hợp hãy thêm compare và errors
dạng chuỗi, ghi đủ Hán · Pinyin · nghĩa Việt cho mọi cụm tiếng Trung.
Không tạo thêm nghĩa hay cách dùng thiếu căn cứ.

Nếu có bài tập soạn sẵn, dùng đúng các dạng trong mẫu. focus phải khớp
chính xác word trong cùng bài, có explanation. Với câu hỏi lựa chọn,
đúng một correct là true. Nếu không có bài tập, bỏ exercises hoặc dùng [].
Tự kiểm tra trước khi gửi. Tên tệp đề nghị boya-03.json cho bài 3.
```

## Hợp đồng dữ liệu

[Schema Draft 2020-12](lesson.schema.json) quy định kiểu, tên trường và cấu trúc. [example.json](example.json) là bài minh họa độc lập gồm bốn dạng bài tập. Không đưa tệp minh họa vào danh mục chung.

| Khóa | Nội dung |
|---|---|
| `format`, `title`, `words` | Bắt buộc. Giá trị định dạng là `boya-2`. Mỗi tệp chứa một bài và ít nhất một từ. |
| `level` | Chuỗi tùy chọn. Có thể ghi số trang PDF và nguồn của ví dụ. |
| `word`, `pinyin`, `pos`, `meaning`, `core` | Chữ Hán, Pinyin có dấu, từ loại, nghĩa ngắn, giải thích cốt lõi. |
| `uses[]` | Ít nhất một cách dùng. Mỗi phần tử có cụm `phrase`, lời giải thích `context` và ít nhất hai câu khác nhau trong `examples`. |
| `exampleCn`, `examplePinyin`, `exampleVi` | Cung cấp cả ba hoặc bỏ cả ba để dùng ví dụ đầu tiên. Nên chọn câu chứa đúng từ để sinh bài điền từ. |
| `compare`, `errors`, `phrases`, `naturalUsage`, `usage`, `emoji` | Chuỗi bổ sung tùy chọn, bỏ trường khi chưa có dữ liệu. |
| `exercises[]` | Có thể bỏ. Nếu cung cấp, từng bài có `type`, `focus`, `explanation` và các trường tương ứng bên dưới. |

- `context` và `collocation` có `question` và `options`. Mỗi đáp án gồm `cn`, `pinyin`, `vi`, `correct` kiểu boolean và `feedback`. Cần ít nhất hai lựa chọn khác nhau.
- `translation` và `sentence` có `vietnamese`, `sampleCn`, `samplePinyin`. Với `sentence`, thêm `parts` gồm các cụm khác nhau theo đúng thứ tự, mỗi cụm đủ `cn`, `pinyin`, `vi`. Với `translation`, có thể bổ sung mảng gợi ý `hints` và danh sách đáp án `answers` gồm cả đáp án mẫu.
- Câu soạn sẵn được ưu tiên. Website bổ sung câu tự động khi một dạng có dưới 10 câu, nếu dữ liệu cho phép. Câu lựa chọn tự sinh cần hai từ khác làm phương án nhiễu. Xếp câu cần tách được 2–9 cụm không trùng.
- Ứng dụng còn kiểm tra trùng chữ Hán sau chuẩn hóa NFKC và bỏ khoảng trắng, tham chiếu `focus`, số đáp án đúng, thứ tự cụm và ví dụ lặp. Kiểm tra tự động không thể xác nhận mọi bản dịch hoặc thanh điệu đều chính xác. Lỗi có chỉ số như `words[0]` trỏ đến phần tử đầu tiên.
- Nhập cục bộ vẫn đọc TXT, CSV và JSON đơn giản của bản cũ. Dòng TXT tối thiểu là `学习|xuéxí|học`. Tệp mới gửi để phát hành dùng định dạng đầy đủ. Tệp **Sao lưu** chứa cả tiến độ, chỉ mở bằng **Khôi phục**.

## Khi gửi tệp cho Codex

> Hãy đối chiếu tệp đính kèm với lesson.schema.json và các bài đã có. Nếu là TXT, chuyển thành JSON boya-2. Báo phần chưa đủ dữ liệu thay vì tự điền cho qua kiểm tra. Giữ đúng thứ tự, rà trùng, kiểm tra bài tập, lưu thành lessons/boya-03.json và thêm boya-03 vào lessons/index.json trên nhánh feature/boya-studio-2. Kiểm thử trang tĩnh, dữ liệu cũ và tải lại trên trình duyệt mới. Chưa merge hoặc phát hành.

Tên tệp không gồm đuôi là mã ổn định của bài. Dùng chữ thường ASCII, chữ số, gạch nối, gạch dưới, bắt đầu bằng chữ hoặc số. Không dùng `index`. Với bài mới, thêm mã vào cuối danh mục. Khi sửa bài đã có, giữ nguyên mã. Các bài trong danh mục không được lặp từ. Không ghi PDF, bản sao hay thông tin truy cập vào kho.

## Trước khi triển khai

Kiểm tra mọi tệp được liệt kê và cả example.json với JSON Schema. Trình duyệt kiểm tra thêm dữ liệu giữa các trường. Danh mục có tên trùng, tệp thiếu hoặc bài sai định dạng sẽ dừng khởi tạo thư viện và báo lỗi. Khi đó sửa tệp hoặc danh mục rồi tải lại trang. Không xóa bộ nhớ trình duyệt. Bộ kiểm thử test_pages.py chạy trên một bản sao trang tĩnh và kiểm tra cả trường hợp cập nhật lỗi rồi phục hồi.

Tiến độ gắn với chữ Hán đã chuẩn hóa. Khi sửa lỗi chính tả ở khóa word, lịch sử mang khóa cũ không tự đổi tên. Với bản lưu cũ chưa ghi nhận bài đã chỉnh sửa hay chưa, hãy sao lưu rồi dùng **Thư viện GitHub → Dùng bản GitHub** nếu muốn theo phiên bản mới của bài đó.
