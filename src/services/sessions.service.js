const sessionModel = require("@/models/session.model");

class SessionService {
    async getBySid(sid) {
        try {
            const session = await sessionModel.findBySid(sid);
            return session;
        } catch (error) {
            throw new Error("Lỗi khi lấy session: " + error.message);
        }
    }

    async create(data) {
        try {
            const newSession = await sessionModel.create(data);
            return newSession;
        } catch (error) {
            throw new Error("Lỗi khi tạo session: " + error.message);
        }
    }

    async update(sid, data) {
        try {
            const updateSession = await sessionModel.update(sid, data);
            return updateSession;
        } catch (error) {
            throw new Error("Lỗi khi cập nhật session: " + error.message);
        }
    }

    async remove(sid) {
        try {
            const deleted = await sessionModel.remove(sid);
            return deleted;
        } catch (error) {
            throw new Error("Lỗi khi xoá session: " + error.message);
        }
    }
}

const sessionService = new SessionService();

module.exports = sessionService;
