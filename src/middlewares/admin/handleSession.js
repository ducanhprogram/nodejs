const sessionService = require("@/services/sessions.service");
const userService = require("@/services/users.service");
const { randomUUID } = require("node:crypto");
/*
1. Tạo ra session ID (sid) -> bằng một chuỗi ngẫu nhiên, không trùn lặp
2. Gửi phản hồi (server - client) yêu cầu brower tạo ra cookie sid=xxx
3. Lấy sid từ cookie để xác định client
*/

async function handleSession(req, res, next) {
    let _sid = req.cookies.sid;
    let session = _sid && (await sessionService.getBySid(req.cookies.sid));

    if (!session) {
        _sid = randomUUID();
        const date = new Date();
        session = await sessionService.create({ sid: _sid });
        date.setDate(date.getDate() + 1);
        res.set("Set-Cookie", `sid=${_sid}; path=/; httpOnly; expires=${date}`);
    }

    // const sessionData = JSON.parse(session.data ?? null) ?? {};
    // const userId = sessionData.userId;

    // res.locals.currentUser = null;
    // if (userId) {
    //     res.locals.currentUser = await userService.getById(userId);
    // }

    req.session = JSON.parse(session.data || null) ?? {};

    res.on("finish", async () => {
        return await sessionService.update(_sid, { data: JSON.stringify(req.session) });
    });

    next();
}

module.exports = handleSession;
