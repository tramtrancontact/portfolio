# Hướng dẫn sửa và đăng portfolio

## Các thư mục

| Muốn sửa | Mở file |
|---|---|
| Chữ ở trang chính (hero, Experience, giải thưởng, liên hệ) | `index.html` |
| Ảnh chân dung ở hero | thay file `home/img/tram-tran.webp` (ảnh đã tách nền, giữ nguyên tên) |
| Một dự án: tên, mô tả, link, hình trong popup | `projects/<tên dự án>/info.js` |
| Hình của một dự án | `projects/<tên dự án>/images/` |
| Trang riêng của Techcombank, YSL Libre, Generali, nhóm beauty | `index.html`, `style.css`, `script.js` trong thư mục dự án đó |
| Màu sắc, kiểu chữ trang chính | `home/style.css` (màu ở phần `:root` đầu file) |

Mỗi dự án nằm gọn trong một thư mục, nên bạn sửa từng thư mục rồi chép đè lại là trang chính tự cập nhật. Không cần bước "ghép" nào khác.

## Các ô trong `info.js`

- `title`, `tagline`: tên và dòng phụ
- `thumb`: hình đại diện `['tên-file', rộng, cao]`
- `summary`: câu ngắn ngoài trang chính (không có thì lấy câu đầu của `text`)
- `text`: các đoạn văn trong popup
- `points`: gạch đầu dòng, viết `'Nhãn: nội dung'`
- `url`, `cta`: link và chữ trên nút ở góc popup
- `links`: thêm nút, viết `['Chữ', 'https://...']`
- `blocks`: các phần trong popup
  - `cards`: thẻ hình đặt cạnh nhau; mỗi thẻ có `image`, `title`, `text`, `url`
  - `slides`: trình chiếu từng hình, viết `['tên-file', 'mô tả']`
  - `feature`: một hình lớn cạnh một đoạn chữ
  - `emails`: tình huống và email trả lời

Lưu ý: giữ dấu phẩy giữa các dòng. Nếu câu có dấu nháy đơn thì dùng `’` thay cho `'`.

## Xem thử trên máy

Bấm đúp vào `index.html`.

## Đăng lên GitHub Pages

1. Tạo repository mới trên GitHub, chọn **Public**.
2. Bấm **Add file → Upload files**, kéo **toàn bộ nội dung bên trong** thư mục này vào (`index.html` phải nằm ngoài cùng), rồi bấm **Commit changes**.
3. Vào **Settings → Pages**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm **Save**.
4. Chờ vài phút, địa chỉ trang sẽ hiện ngay ở mục Pages.

Lần sau chỉ cần tải lên lại file hoặc thư mục dự án vừa sửa.
