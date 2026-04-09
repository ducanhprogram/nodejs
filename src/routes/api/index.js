const express = require("express");
const router = express.Router();

const usersRouter = require("./users.route");
const postsRouter = require("./posts.route");

router.use("/users", usersRouter);
router.use("/posts", postsRouter);

module.exports = router;

/*
1. Tài nguyên ở dạng số nhiều: /posts, /comments, /users, /products, ...
2. Có phiên bản rõ ràng: thể hiện trên pathname hoặc header: /api/v1/...
3. Tuân thủ HTTP methoads, HTTP codes
    - POST: Tạo một tài nguyên mới => 201 + dữ liệu vừa tạo
    - GET: Lấy dữ liệu => 200 + dữ liệu
    - PUT: Sửa tài nguyên (replaces all) => 200 + dữ liệu vừa sửa
            - Dữ liệu: {id: 1, name: "John", age: 18, address: "Hà Nội"}
            - Gửi lên : {name: "Bob"} => {id: 1, name: "John", age: null, address: null}
    - PATCH: Sửa tài nguyên (sửa một phần) => 200 + dữ liệu vừa sửa
    - DELETE: Xóa tài nguyên => 200 or (204)
*/

// RESTful API:

// Search : [GET] /api/v1/search?q=tu-khoa
