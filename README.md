# Phân tích BA mini

## Giao diện sản phẩm
### Màn hình tạo phiếu đề nghị tour
![Trang thêm tour](image-5.png)

### Màn hình danh sách và chi tiết tour
![Trang xem thông tin các tour](image-4.png)
## 1. Phân tích bài toán
Đây là một mini system quản lý đặt tour dành cho nhân viên của doanh nghiệp nhằm mục địch đặt tour cho khách hàng.
* Màn hình thêm tour gồm các trường valid các trường bắt buộc nhập, số lượng hay đơn giá > 0.
* Màn hình xem tất cả các tour sẽ lấy tất cả các tour từ dtb, ngoài ra có thể xem chi tiết mỗi tour về các dịch vụ của mỗi tour đó. 
* Các logic business được yêu cầu như: ít nhất 1 dịch vụ, nếu là MICE thì số lượng khách > 10 (đây là Tour quy mô công ty) sẽ hiển thị cảnh báo,...
* Đối với các đơn > 100tr trạng thái là "Chờ duyệt quản lý"

**Frontend** gồm 2 màn hình: Đăng ký tour, Xem thông tin tour

**Backend** gồm 3 API:
* `POST /api/requests` -> Khởi tạo phiếu đề nghị mới.
* `GET /api/requests` -> Lấy danh sách toàn bộ các phiếu trong hệ thống.
* `GET /api/requests/{id}` -> Xem chi tiết thông tin và dịch vụ của một phiếu cụ thể.

## 2. Giả định nghiệp vụ
Tạo phiếu: 
* Nhân viên nhập thông tin tour 
* Thêm các dịch vụ
* Báo giá tiền cho khách
* Submit dữ liệu

Xem phiếu:
* Xem tất cả thông tin phiếu đăng ký bao gồm (thông tin tour, dịch vụ,...)
* Xem chi tiết phiếu

Đối với đơn hàng > 100tr trạng thái gán "Chờ duyệt quản lý" do đây là đơn hàng lớn cần confirm lại với quản lý
## 3. Các câu hỏi nếu triển khai thực tế
* Quy trình thực tế sẽ thế nào, cần thêm những Status nào.
* Nếu đơn bị từ chối thì luồng xử lí sẽ ra sao.
* Chi phí thực tế ra sao, sẽ ra sao nếu thêm phí phát sinh

## 4. Khó khăn gặp phải
* Xung đột phiên bản các package trong quá trình setup môi trường
* Chưa thành thạo tech này nên còn khá lệ thuộc vào AI trong quá trình code
