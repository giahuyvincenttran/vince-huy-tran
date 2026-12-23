# Edit video bằng AI với Claude Code

Người viết: Vince - Huy Trần

## Bước 1: Chuẩn bị thư mục và mở Claude Code

Bạn có một thư mục chứa clip gốc và Claude Code đã mở đúng thư mục đó. Mọi file video ở các bước sau đều nằm trong này.

### Bạn làm

1. Kiểm tra gói Claude của bạn. Claude Code trong app cần gói trả phí (Pro, Max, Ultra, Team, Enterprise), gói miễn phí không có.
2. Tải app Claude cho máy tính tại claude.com/download, cài rồi đăng nhập.
3. Tạo thư mục video-dau-tien trên máy, bên trong có 4 thư mục con: goc, nhac, lam-viec, xuat.
4. Chép một clip dài 30 tới 60 giây vào thư mục goc. Giữ thêm một bản sao ở chỗ khác.
5. Mở app Claude, bấm Code ở đầu thanh bên, chọn mục đầu trong nhóm Local ở ô môi trường.
6. Bấm ô thư mục cạnh đó, chọn “Open folder…” rồi chọn video-dau-tien.
7. Ở ô chọn chế độ gần khung nhập, chọn Manual để Claude hỏi bạn trước khi chạy lệnh hay sửa file.
8. Làm cả 10 bước trong cùng một cuộc trò chuyện, để Claude nhớ những gì bạn đã chọn.

### Xong khi

- [ ] Thư mục video-dau-tien có đủ 4 thư mục con goc, nhac, lam-viec, xuat và clip của bạn nằm trong goc.
- [ ] Mục Code trong app Claude hiển thị đúng tên thư mục video-dau-tien cùng khung nhập lệnh sẵn sàng.
- [ ] Bạn đã lưu thêm một bản sao của clip gốc bên ngoài thư mục video-dau-tien.

### Nếu bị vướng

- Không thấy nút Code ở đầu thanh bên trong app Claude. Kiểm tra bạn đã đăng nhập đúng tài khoản có gói trả phí chưa, rồi khởi động lại app Claude.
- Claude hiện khung xin phép trước khi chạy lệnh hoặc sửa file. Đúng như vậy khi bạn chọn Manual. Đọc nhanh xem lệnh làm gì, chưa hiểu thì hỏi lại Claude, đúng ý thì bấm cho phép.

## Bước 2: Cài công cụ dựng video trên máy

Máy tính của bạn có đủ FFmpeg để cắt ghép hình tiếng, faster-whisper để chép lời trên máy và Pillow để vẽ thẻ chữ.

### Bạn làm

1. Chép prompt (đoạn yêu cầu viết sẵn) ở dưới và dán vào khung chat của Claude Code.
2. Nhấn gửi và chờ Claude kiểm tra máy trước, chưa cài đặt gì ngay.

### Prompt

```text
Tôi không biết code. Hãy giúp tôi chuẩn bị máy để dựng video trong thư mục này.

1. Kiểm tra máy đã có FFmpeg (có hỗ trợ libass và libx264), Python 3.9 trở lên và gói faster-whisper, Pillow chưa. Chỉ kiểm tra, chưa cài gì.
2. Lập bảng: thứ nào đã có, thứ nào thiếu, dùng để làm gì.
3. Hỏi tôi trước khi cài từng thứ. Windows thì ưu tiên winget, macOS thì ưu tiên Homebrew và dùng bản ffmpeg-full vì bản ffmpeg thường không có libass. Bản này không tự vào PATH, nên phải gọi bằng đường dẫn đầy đủ.
4. Gói Python thì cài vào một môi trường riêng tên .venv trong thư mục này.
5. Cài xong, chạy thử từng công cụ. Nếu vừa cài mà không tìm thấy, thử gọi bằng đường dẫn đầy đủ trước khi kết luận là lỗi.
6. Ghi đường dẫn từng công cụ vào lam-viec/cong-cu.md. Ở các bước sau, luôn đọc file này trước.
7. Từ bước sau, mỗi khi tôi chọn hay duyệt điều gì, ghi thêm vào lam-viec/lua-chon.md.

Báo kết quả bằng tiếng Việt, câu ngắn.

Không xoá hay sửa file nào trong thư mục goc.
```

### Khi Claude trả lời

1. Đọc bảng công cụ đã có và còn thiếu mà Claude liệt kê, rồi trả lời “Đồng ý, bạn cài giúp tôi các phần còn thiếu”.
2. Đọc kỹ từng khung xin quyền cài đặt hiện ra, thấy đúng công cụ cần cài thì bấm cho phép.
3. Chờ Claude cài xong gói Python vào thư mục .venv và chạy thử lại từng công cụ.

### Xong khi

- [ ] Claude báo kết quả chạy thử đạt cho cả FFmpeg, Python, faster-whisper và Pillow.
- [ ] Thư mục video-dau-tien xuất hiện thư mục .venv và thư mục goc vẫn còn nguyên vẹn.
- [ ] Trong lam-viec có file cong-cu.md ghi đường dẫn các công cụ.

### Nếu bị vướng

- Máy macOS báo FFmpeg thiếu libass, phần dùng để gắn phụ đề vào hình. Nhắn Claude: “Hãy cài ffmpeg-full qua Homebrew và lưu lại đường dẫn đầy đủ để dùng cho các bước sau”.
- Vừa cài xong mà Claude vẫn báo không tìm thấy công cụ. Đóng hẳn app Claude, mở lại đúng thư mục và cuộc trò chuyện cũ, rồi nhắn: “Kiểm tra lại các công cụ vừa cài giúp tôi”.
- Máy Windows báo chưa có winget hoặc không cài tự động được. Nhắn Claude: “Máy tôi không chạy được winget, hãy chỉ tôi cách cài FFmpeg và Python thay thế từng bước”.
- Quá trình cài dừng giữa chừng và hiện thông báo lỗi. Chép nguyên đoạn lỗi dán lại cho Claude rồi nhắn: “Tôi gặp lỗi này khi cài, hãy kiểm tra và sửa giúp tôi”.

## Bước 3: Xem footage và sửa bản chép lời

Bạn nắm thông số của footage (clip quay thô), có ảnh xem nhanh 6 khung hình và bản chép lời đúng để làm gốc cắt ghép.

### Bạn làm

1. Kiểm tra clip gốc đã nằm sẵn trong thư mục goc.
2. Dán prompt, thay cụm [NỀN TẢNG: …] bằng nơi bạn định đăng, rồi bấm gửi.
3. Chờ máy chạy chép lời; lần đầu faster-whisper phải tải mô hình về máy nên sẽ lâu hơn các lần sau.

### Prompt

```text
Xem video trong thư mục goc và cho tôi biết đang có gì, chưa sửa gì cả. Tôi sẽ đăng video này ở [NỀN TẢNG: Reels, TikTok, Shorts hay YouTube]. Ghi lại vào lam-viec/lua-chon.md.

1. Báo độ dài, kích thước khung hình, số khung hình mỗi giây, video dọc hay ngang, âm lượng trung bình.
2. Nghe và chép lời bằng faster-whisper, ngôn ngữ tiếng Việt, có mốc thời gian từng từ. Dùng mô hình large-v3, máy yếu thì dùng medium. Báo tôi dung lượng cần tải trước khi tải. Lưu bản chép vào lam-viec/loi-goc.json và một bản dễ đọc ở lam-viec/loi-goc.md, mỗi câu một dòng kèm phút:giây.
3. Đánh dấu [?] ở tên riêng, con số và chỗ bạn nghe không chắc.
4. Trích 6 khung hình rải đều, ghép thành một ảnh lam-viec/tong-quan.jpg.
5. Tóm tắt trong 5 dòng: video nói về gì, câu nào mạnh nhất để mở đầu, tiếng có ồn không, chỗ nào nói vấp. Nếu khung hình không khớp nơi đăng, nói rõ sẽ phải cắt phần nào.

Xong thì dừng lại chờ tôi sửa bản chép lời.
```

### Khi Claude trả lời

1. Mở ảnh lam-viec/tong-quan.jpg để xem 6 khung hình rải đều và đọc phần tóm tắt 5 dòng của Claude.
2. Mở lam-viec/loi-goc.md, sửa những chỗ có dấu [?] cho đúng rồi xoá dấu đó.
3. Lưu file lam-viec/loi-goc.md sau khi sửa xong, giữ nguyên mốc phút:giây ở đầu dòng.
4. Nhắn lại cho Claude: “Tôi đã sửa xong lam-viec/loi-goc.md” để chuyển sang bước tiếp theo.

### Xong khi

- [ ] Thư mục lam-viec có đủ 3 file: loi-goc.json, loi-goc.md và tong-quan.jpg.
- [ ] File lam-viec/loi-goc.md không còn dấu [?] và khớp với lời bạn nói trong clip.

### Nếu bị vướng

- Chờ lâu mà chưa thấy bản chép lời hiện ra. Lần đầu faster-whisper cần tải mô hình về máy. Nếu thấy đứng yên lâu, nhắn Claude: “Kiểm tra giúp tôi tiến độ tải mô hình”.
- Bản chép lời sai nhiều tên riêng hoặc từ tiếng Anh. Bạn sửa thẳng trong lam-viec/loi-goc.md rồi lưu lại. Các bước cắt lời và làm phụ đề sau đều lấy chữ từ file này.
- Claude báo không tìm thấy file video nào trong thư mục goc. Kiểm tra lại bạn đã chép clip vào đúng video-dau-tien/goc chưa, rồi nhắn Claude: “Tôi đã chép clip vào goc, bạn chạy lại giúp tôi”.

## Bước 4: Làm sạch tiếng ồn nền

Giọng nói đều và rõ hơn, bớt tiếng ù và tiếng ồn nền. File trong thư mục goc vẫn giữ nguyên.

### Bạn làm

1. Dán prompt bước này vào Claude Code và nhấn gửi.
2. Chờ Claude đo tiếng ồn nền và tạo hai bản nghe thử đã cân cùng độ to khoảng -16 LUFS (đơn vị đo độ to âm thanh).

### Prompt

```text
Làm sạch tiếng của video trong thư mục goc. Không sửa file gốc.

1. Đo tiếng ồn nền ở một đoạn không có giọng nói và cho tôi biết con số.
2. Tạo hai bản tiếng bằng FFmpeg: bản A lọc nhẹ, bản B lọc mạnh hơn. Cả hai cắt tiếng ù trầm dưới 80 Hz và giảm ồn bằng bộ lọc afftdn.
3. Đưa cả hai về cùng độ to, khoảng -16 LUFS, để tôi so cho công bằng.
4. Xuất hai file nghe thử dài 20 giây, cùng một đoạn: lam-viec/tieng-A.wav và lam-viec/tieng-B.wav.

Dừng lại để tôi nghe và chọn. Tôi chọn xong mới áp dụng cho cả video và lưu thành lam-viec/01-tieng-sach.mp4, giữ nguyên phần hình, không nén lại.
```

### Khi Claude trả lời

1. Mở lần lượt lam-viec/tieng-A.wav và lam-viec/tieng-B.wav để nghe so sánh bằng tai nghe hoặc loa.
2. Chọn bản nghe tự nhiên, không bị méo giọng rồi nhắn Claude: “Tôi chọn bản A, hãy áp dụng cho cả video” hoặc đổi sang bản B.
3. Mở lam-viec/01-tieng-sach.mp4 nghe thử vài đoạn để chắc giọng nói đều và dễ nghe.

### Xong khi

- [ ] Thư mục lam-viec có hai file thử tieng-A.wav, tieng-B.wav và file 01-tieng-sach.mp4.
- [ ] Khi phát 01-tieng-sach.mp4, tiếng ồn nền giảm rõ và giọng nói không bị nghẹt.

### Nếu bị vướng

- Cả bản A và bản B nghe giọng đều bị méo hoặc có tiếng vang lạ. Nhắn Claude: “Cả hai bản đều lọc hơi gắt, hãy tạo bản C lọc nhẹ hơn bản A rồi cho tôi nghe thử”.
- Nghe thử xong vẫn thấy tiếng quạt hoặc tiếng ù nền còn rõ. Nhắn Claude: “Bản B vẫn còn tiếng ù, hãy tăng mức lọc ồn thêm một chút nhưng giữ giọng không bị méo”.

## Bước 5: Cắt lời thừa và khoảng lặng

Video gọn hơn vì đã bỏ tiếng ừ à, câu nói vấp và khoảng lặng dài, mà không mất ý hay đổi nghĩa câu. Khung hình đã đúng với nơi bạn đăng.

### Bạn làm

1. Kiểm tra bạn đã lưu bản sửa của lam-viec/loi-goc.md từ bước xem footage.
2. Dán prompt bước này vào Claude Code và chờ bảng đề xuất cắt.

### Prompt

```text
Giúp tôi cắt lời thừa trong lam-viec/01-tieng-sach.mp4, dựa vào bản chép lời tôi đã sửa ở lam-viec/loi-goc.md và mốc thời gian trong lam-viec/loi-goc.json.

1. Lập bảng đề xuất cắt, chưa cắt: mốc bắt đầu, mốc kết thúc, lời bị bỏ, lý do. Chỉ chọn tiếng ừ à, câu nói vấp, câu nói lại và khoảng lặng dài hơn 0,8 giây.
2. Không bỏ từ phủ định, con số, tên riêng hay ý nào làm đổi nghĩa câu.
3. Chờ tôi duyệt bảng.
4. Khi cắt, đặt điểm cắt trong khoảng lặng, không cắt giữa chữ. Nối tiếng bằng đoạn chuyển rất ngắn để không nghe tiếng bụp.
5. Nếu khung hình chưa khớp nơi đăng (Reels, TikTok, Shorts là 1080x1920, YouTube là 1920x1080), cho tôi xem một ảnh thử cách cắt khung, chờ tôi đồng ý rồi cắt khung luôn ở bước này. Khuôn mặt phải nằm trọn trong khung suốt video.
6. Lưu lam-viec/02-da-cat.mp4, nén hình ở mức CRF 18 trở xuống, rồi chép lời lại từ chính file này vào lam-viec/loi-sau-cat.json. So với bản đã duyệt và báo từ nào bị mất hoặc bị cụt.
```

### Khi Claude trả lời

1. Đọc từng dòng trong bảng đề xuất cắt. Xem kỹ con số, tên riêng và từ phủ định.
2. Nếu đồng ý hết, nhắn Claude: “Duyệt bảng cắt này, hãy cắt video giúp tôi”.
3. Nếu muốn giữ lại đoạn nào, nhắn rõ số thứ tự: “Giữ lại dòng 3, cắt các dòng còn lại”.
4. Nếu Claude cần cắt khung cho vừa nơi đăng, xem ảnh thử. Mặt bạn phải nằm trọn trong khung thì mới đồng ý.
5. Xem lại lam-viec/02-da-cat.mp4 và đọc báo cáo kiểm tra từ bị mất mà Claude gửi sau khi cắt.

### Xong khi

- [ ] Thư mục lam-viec có file 02-da-cat.mp4 và file chép lời mới loi-sau-cat.json.
- [ ] Video phát liền mạch qua các điểm cắt, không có tiếng bụp và không bị cụt chữ.

### Nếu bị vướng

- Nghe thấy từ cuối câu bị cụt hoặc có tiếng bụp nhỏ ngay chỗ nối. Nhắn Claude: “Chỗ mốc [giây] bị cụt chữ, hãy nới điểm cắt ra thêm chút và làm đoạn chuyển tiếng mượt hơn”.
- Claude cắt nhầm một câu bạn muốn giữ lại. File 01-tieng-sach.mp4 vẫn còn nguyên. Nhắn Claude: “Giữ lại câu [nội dung câu] và cắt lại từ 01-tieng-sach.mp4”.

## Bước 6: Thêm thẻ đồ hoạ nhấn ý

Video có 3 thẻ chữ ở những chỗ cần nhấn, đọc được trên điện thoại và không che mặt.

### Bạn làm

1. Chọn một màu chủ đạo cho thẻ chữ, ví dụ mã màu hex hoặc tên màu tiếng Việt.
2. Dán prompt bước này vào Claude Code, thay cụm [MÀU CỦA BẠN] bằng màu vừa chọn rồi nhấn gửi.

### Prompt

```text
Thêm đồ hoạ vào lam-viec/02-da-cat.mp4.

1. Đọc lam-viec/loi-sau-cat.json, chọn 3 chỗ đáng nhấn: một con số, một từ khoá, một ý chính. Sửa tên riêng, con số và chính tả theo lam-viec/loi-goc.md. Mỗi thẻ tối đa 6 từ.
2. Đưa tôi bảng: mốc hiện, mốc tắt, chữ trên thẻ. Chờ tôi duyệt.
3. Vẽ mỗi thẻ thành ảnh PNG nền trong suốt bằng Python và Pillow. Dùng font có đủ dấu tiếng Việt, màu chính là [MÀU CỦA BẠN], chữ đủ lớn để đọc trên điện thoại.
4. Ghép vào video bằng FFmpeg, hiện và tắt mờ trong 0,3 giây. Không che mặt người nói, chừa một phần ba dưới của khung hình cho phụ đề.
5. Lưu lam-viec/03-do-hoa.mp4. Chụp một khung hình ở giữa mỗi thẻ, ghép thành lam-viec/kiem-do-hoa.jpg và tự kiểm tra dấu tiếng Việt, chữ tràn, che mặt trước khi báo xong.
```

### Khi Claude trả lời

1. Đọc bảng 3 thẻ chữ Claude đề xuất: kiểm tra mốc hiện, mốc tắt và chữ trên từng thẻ.
2. Duyệt bằng câu “Đồng ý 3 thẻ này, hãy vẽ và ghép vào video” hoặc yêu cầu sửa chữ trước khi ghép.
3. Mở lam-viec/kiem-do-hoa.jpg và lam-viec/03-do-hoa.mp4 để kiểm tra dấu tiếng Việt, vị trí thẻ và độ rõ.

### Xong khi

- [ ] Thư mục lam-viec có ảnh kiểm tra kiem-do-hoa.jpg và video 03-do-hoa.mp4.
- [ ] Cả 3 thẻ hiện đúng dấu tiếng Việt, không tràn khung, không che mặt và chừa trống phần dưới cho phụ đề.

### Nếu bị vướng

- Chữ trên thẻ bị lỗi dấu tiếng Việt hoặc che mất một phần khuôn mặt. Nhắn Claude: “Thẻ số [số] bị lỗi dấu hoặc che mặt, hãy đổi font tiếng Việt khác và dời thẻ lên vùng trống”.
- Thẻ hiện quá nhanh, người xem chưa kịp đọc hết chữ. Nhắn Claude: “Kéo dài thời gian hiện của thẻ số [số] thêm một chút rồi ghép lại 03-do-hoa.mp4”.
- Sau này bạn muốn làm đồ hoạ chuyển động nhiều hơn thẻ chữ tĩnh. Bạn có thể dùng thêm Remotion. Công cụ này miễn phí cho cá nhân và công ty tới 3 người, công ty lớn hơn cần giấy phép.

## Bước 7: Tạo và gắn phụ đề tiếng Việt

Bạn có file SRT (tệp phụ đề rời chứa lời và mốc giờ) để dùng lại và bản video đã gắn phụ đề dễ đọc.

### Bạn làm

1. Dán prompt bước này vào Claude Code. Nếu bạn có nói từ tiếng Anh hay tên riêng khó, ghi thêm cách viết đúng ở cuối, rồi nhấn gửi.
2. Chờ Claude tạo file phụ đề rời xuat/phu-de.srt trước khi gắn vào hình.

### Prompt

```text
Làm phụ đề tiếng Việt cho lam-viec/03-do-hoa.mp4.

1. Dùng lời và mốc thời gian trong lam-viec/loi-sau-cat.json. Sửa chính tả theo lam-viec/loi-goc.md, không thêm từ mà tôi không nói.
2. Mỗi dòng tối đa 28 ký tự, tối đa 2 dòng. Hết câu thì sang phụ đề mới, không để cuối câu này dính đầu câu sau. Ngắt theo cụm nghĩa, không tách từ ghép, tên riêng hay con số khỏi đơn vị.
3. Lưu phụ đề rời ở xuat/phu-de.srt. Mở ra cho tôi đọc và sửa trước.
4. Sau khi tôi duyệt, gắn phụ đề vào hình: chữ trắng viền đậm, nằm trên mép dưới khoảng một phần năm khung hình. Dùng font có đủ dấu tiếng Việt và ghi rõ tên font đã dùng.
5. Lưu lam-viec/04-phu-de.mp4. Chụp khung hình ở câu đầu, câu dài nhất và câu cuối ghép thành lam-viec/kiem-phu-de.jpg. Kiểm tra dấu tiếng Việt, chữ tràn và phụ đề có đè lên thẻ đồ hoạ không.
```

### Khi Claude trả lời

1. Mở xuat/phu-de.srt đọc từ đầu tới cuối, sửa chỗ ngắt dòng lạ hoặc sai chính tả rồi lưu lại.
2. Nhắn Claude: “Tôi đã duyệt xuat/phu-de.srt, hãy gắn phụ đề vào video giúp tôi”.
3. Mở lam-viec/kiem-phu-de.jpg và lam-viec/04-phu-de.mp4 để kiểm tra chữ và độ khớp với tiếng.

### Xong khi

- [ ] Thư mục xuat có file phu-de.srt và thư mục lam-viec có video 04-phu-de.mp4.
- [ ] Phụ đề đủ dấu tiếng Việt, chữ trắng viền đậm, không đè thẻ đồ hoạ và không sát mép dưới.

### Nếu bị vướng

- Phụ đề bị lỗi font dấu tiếng Việt hoặc hiện thành ô vuông. Nhắn Claude: “Font phụ đề đang lỗi dấu, hãy đổi sang font hệ thống hỗ trợ đủ tiếng Việt rồi xuất lại 04-phu-de.mp4”.
- Phụ đề chạy sớm hoặc chậm hơn lời nói. Nhắn Claude: “Phụ đề đang lệch so với giọng nói ở đoạn [mốc giờ], hãy chỉnh lại mốc trong xuat/phu-de.srt và gắn lại”.
- Một dòng phụ đề ngắt làm đôi giữa tên riêng hoặc con số. Mở xuat/phu-de.srt gộp lại trên cùng một dòng, lưu lại rồi nhắn Claude gắn lại phụ đề vào 03-do-hoa.mp4.

## Bước 8: Lồng nhạc nền và cân âm lượng

Video có nhạc nền tự nhỏ lại khi bạn nói, tổng âm lượng đạt chuẩn -14 LUFS để nghe rõ khi đăng tải.

### Bạn làm

1. Tải một bản nhạc được phép dùng, ví dụ từ thư viện nhạc miễn phí của Mixkit tại mixkit.co.
2. Đọc kỹ giấy phép của bản nhạc đó và lưu lại đường link nguồn.
3. Chép file nhạc vừa tải vào thư mục nhac trong video-dau-tien.
4. Dán prompt bước này vào Claude Code và nhấn gửi.

### Prompt

```text
Thêm nhạc nền vào lam-viec/04-phu-de.mp4. File nhạc nằm trong thư mục nhac.

1. Chọn đoạn nhạc hợp với độ dài video, vào nhanh trong 0,3 giây và tắt dần ở giây cuối.
2. Khi có giọng nói, nhạc tự hạ xuống khoảng 5 dB rồi lên lại từ từ. Lời nói phải luôn rõ hơn nhạc.
3. Làm hai bản thử 20 giây: lam-viec/nhac-nho.mp4 và lam-viec/nhac-ro.mp4. Chờ tôi chọn.
4. Áp dụng bản tôi chọn cho cả video, giữ nguyên phần hình. Đưa tổng âm lượng về -14 LUFS, đỉnh không quá -1,5 dBTP.
5. Lưu lam-viec/05-co-nhac.mp4 và báo số đo trên file vừa lưu.
```

### Khi Claude trả lời

1. Nghe lam-viec/nhac-nho.mp4 và lam-viec/nhac-ro.mp4 để so hai mức nhạc.
2. Nhắn Claude chọn bản bạn thích: “Tôi chọn bản nhạc nhỏ, hãy áp dụng cho cả video”.
3. Mở lam-viec/05-co-nhac.mp4 nghe đoạn đầu, đoạn có giọng nói và giây cuối để kiểm tra nhạc tắt dần.

### Xong khi

- [ ] Thư mục lam-viec có file 05-co-nhac.mp4.
- [ ] Claude báo số đo trên file vừa lưu: khoảng -14 LUFS, đỉnh âm thanh không quá -1,5 dBTP (đơn vị đo mức to nhất, giữ dưới số này để tiếng không bị rè).
- [ ] Nghe trực tiếp thấy lời nói luôn rõ hơn nhạc và nhạc tắt êm ở giây cuối.

### Nếu bị vướng

- Nhạc nền vẫn át giọng nói dù đã chọn bản nhỏ hơn. Nhắn Claude: “Nhạc vẫn hơi to khi tôi nói, hãy hạ nhạc nhỏ thêm một mức rồi xuất lại 05-co-nhac.mp4”.
- Đoạn nhạc mở đầu chưa hợp không khí video. Nhắn Claude: “Hãy lấy đoạn nhạc bắt đầu từ mốc [giây] thay vì từ đầu bài rồi tạo lại hai bản nghe thử”.

## Bước 9: Xuất video hoàn chỉnh và kiểm tra

Bạn có file video để đăng và một bảng kiểm tra hình, tiếng, chữ.

### Bạn làm

1. Dán prompt bước này vào Claude Code rồi nhấn gửi.
2. Chờ Claude xuất file và tự đo lại chính file đó.

### Prompt

```text
Xuất bản cuối từ lam-viec/05-co-nhac.mp4 để đăng ở nơi tôi đã chọn trong lam-viec/lua-chon.md.

1. Xuất xuat/video-hoan-chinh.mp4: H.264, yuv420p, tiếng AAC, giữ số khung hình mỗi giây như bản gốc, có faststart. Kích thước phải đúng với nơi đăng: 1080x1920 cho video dọc, 1920x1080 cho video ngang. Nếu chưa đúng thì dừng lại báo tôi, không cắt khung ở bước này vì sẽ mất chữ.
2. Mở lại chính file vừa xuất và đo: độ dài, kích thước, số khung hình mỗi giây, độ to, đỉnh âm thanh.
3. Chép lời 5 giây đầu và 5 giây cuối để chắc không mất chữ.
4. Trích 12 khung hình rải đều, ghép thành xuat/kiem-tra.jpg.
5. Báo bảng kiểm tra đạt hay chưa đạt từng mục. Mục nào chưa đạt thì nói cách sửa.
```

### Khi Claude trả lời

1. Nếu Claude báo khung hình chưa đúng với nơi đăng, quay lại bước 5 để cắt khung, vì cắt lúc này sẽ mất chữ.
2. Mở ảnh xuat/kiem-tra.jpg để rà nhanh 12 khung hình rải đều từ đầu tới cuối.
3. Đọc bảng kiểm tra đạt hay chưa đạt từng mục; mục nào chưa đạt thì nhờ Claude sửa theo gợi ý.
4. Chép xuat/video-hoan-chinh.mp4 sang điện thoại xem thử một lượt trước khi đăng.

### Xong khi

- [ ] Thư mục xuat có file video-hoan-chinh.mp4 và ảnh kiểm tra kiem-tra.jpg.
- [ ] Tất cả các mục trong bảng kiểm tra đều đạt, 5 giây đầu và 5 giây cuối không mất chữ.

### Nếu bị vướng

- Video xuất ra bị đen hình hoặc không phát được trên điện thoại. Nhắn Claude: “Video không phát được trên điện thoại, hãy kiểm tra và xuất lại đúng chuẩn cho điện thoại”.
- Bạn muốn đổi từ video ngang sang dọc sau khi đã làm xong. Nhắn Claude: “Cắt khung dọc từ lam-viec/02-da-cat.mp4, rồi làm lại đồ hoạ, phụ đề và nhạc theo các lựa chọn cũ”.

## Bước 10: Đóng gói quy trình thành skill cá nhân

Lần sau bạn chỉ cần đưa clip mới. Quy trình được lưu thành skill, tức bộ hướng dẫn Claude tự mở ra khi cần.

### Bạn làm

1. Kiểm tra bạn đã hài lòng với màu sắc, font chữ, mức lọc ồn và mức nhạc của video vừa xong.
2. Dán prompt bước này vào Claude Code và nhấn gửi.

### Prompt

```text
Từ những gì chúng ta vừa làm, cùng với lam-viec/lua-chon.md và lam-viec/cong-cu.md, hãy tạo một skill cá nhân để lần sau tôi chỉ cần đưa footage là làm lại được.

1. Tạo thư mục dung-video trong thư mục skill cá nhân của Claude Code, bên trong có SKILL.md. Phần đầu file có name là dung-video và description nói rõ khi nào dùng.
2. Ghi các bước đã làm theo đúng thứ tự, kèm lựa chọn của tôi: mức lọc ồn, màu, font, cỡ và vị trí phụ đề, mức nhạc, thông số xuất.
3. Giữ nguyên bốn chỗ phải dừng hỏi tôi: bản chép lời, bảng cắt, thẻ đồ hoạ, phụ đề.
4. Chép các script đã chạy tốt vào thư mục scripts của skill. Bỏ đường dẫn và tên file riêng của video này.
5. Mỗi video mới có một thư mục riêng với goc, nhac, lam-viec, xuat. Không ghi đè video cũ. Nếu goc có nhiều clip thì hỏi tôi. Nếu thiếu công cụ hoặc .venv thì kiểm tra và hỏi tôi trước khi cài lại.
6. Đọc lại SKILL.md như người chưa biết gì về cuộc trò chuyện này, chỉ ra chỗ còn thiếu rồi sửa.

Cuối cùng cho tôi 3 câu mẫu để gọi skill.
```

### Khi Claude trả lời

1. Nhắn Claude: “Mở file SKILL.md vừa tạo cho tôi xem”, rồi kiểm tra các lựa chọn của bạn đã ghi đúng chưa.
2. Lưu lại 3 câu mẫu Claude gợi ý. Lần sau, tạo thư mục mới cho video mới, bỏ clip vào goc rồi gọi skill.

### Xong khi

- [ ] Trong .claude/skills ở thư mục người dùng có thư mục dung-video, bên trong có SKILL.md và thư mục scripts (các đoạn lệnh đã chạy tốt).
- [ ] File SKILL.md giữ đủ 4 điểm dừng hỏi bạn: bản chép lời, bảng cắt, thẻ đồ hoạ và phụ đề.
- [ ] Bạn có 3 câu mẫu sẵn dùng để gọi skill cho các video tiếp theo.

### Nếu bị vướng

- Skill vừa tạo vẫn còn ghi cứng tên file video cũ. Nhắn Claude: “Trong SKILL.md hoặc thư mục scripts vẫn còn tên file cũ, hãy bỏ đi để dùng được cho mọi video mới”.
- Lần sau gọi skill nhưng Claude tự chạy thẳng mà không dừng hỏi duyệt. Nhắn Claude: “Cập nhật dung-video/SKILL.md, ghi rõ phải dừng chờ tôi duyệt ở 4 bước: chép lời, bảng cắt, đồ hoạ và phụ đề”.
