### Middleware:

- Middleware là các hàm trung gian chạy giữa request (client gửi lên) và response (server trả về)
- Hiểu đơn giản Middleware giống như người kiểm tra/ xử lý request trước khi đến controller

> Middleware nhận gì : Middleware có dạng  
> (req, res, next) => {}

```
3 thám số
. req (request)
-> Chứ thông tin từ client (body, params, query, headers, ...)

. res (response)
-> dùng để trả kết quả về client

.next  (function)
-> gọi để chuyển sang middleware tiếp theo

- Luồng: Request → Middleware 1 → Middleware 2 → Controller → Response

⚠️ Quan trọng:
Nếu không gọi next() → request sẽ bị treo
Nếu res.send() rồi → kết thúc luôn
```
