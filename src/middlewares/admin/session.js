const session = require("express-session");
const MySQLStore = require("express-mysql-session")(session);
const db = require("@/configs/db");

// Tạo MySQL store (tuỳ chọn, nên dùng để tránh mất session khi restart)
const sessionStore = new MySQLStore({}, db);

app.use(
    session({
        secret: "your-secret-key", // đổi thành chuỗi ngẫu nhiên mạnh
        resave: false,
        saveUninitialized: false,
        store: sessionStore, // bỏ dòng này nếu dùng MemoryStore (RAM)
        cookie: {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000, // 1 ngày
        },
    }),
);

// Bỏ cookieParser nếu chỉ dùng cho session (express-session tự xử lý cookie sid)
// Giữ lại nếu bạn còn dùng req.cookies ở chỗ khác
