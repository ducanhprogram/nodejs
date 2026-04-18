const userModel = require("@/models/users.model");

class UserService {
    async getAll(page, limit) {
        try {
            const users = await userModel.findAll(page, limit);
            const total = await userModel.count();
            return { users, total };
        } catch (error) {
            throw new Error("Lỗi khi lấy danh sách user: " + error.message);
        }
    }

    async getById(id) {
        try {
            const user = await userModel.findById(id);
            return user;
        } catch (error) {
            throw new Error("Lỗi khi lấy id user: " + error.message);
        }
    }

    async getByEmail(email) {
        try {
            const user = await userModel.findByEmail(email);
            return user;
        } catch (error) {
            throw new Error("Lỗi khi tìm user: " + error.message);
        }
    }

    async getByEmailAndPassword(email, password) {
        try {
            const user = await userModel.findByEmailAndPassword(email, password);
            return user;
        } catch (error) {
            throw new Error("Lỗi khi tìm user: " + error.message);
        }
    }

    async create(data) {
        try {
            const newUser = await userModel.create(data);
            return newUser;
        } catch (error) {
            throw new Error("Lỗi khi tạo user: " + error.message);
        }
    }

    async update(id, data) {
        try {
            const updateUser = await userModel.update(id, data);
            return updateUser;
        } catch (error) {
            throw new Error("Lỗi khi update user: " + error.message);
        }
    }

    async remove(id) {
        const deleteUser = await userModel.remove(id);
        return deleteUser;
    }
}

const userService = new UserService();

module.exports = userService;
