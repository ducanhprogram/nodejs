const userModel = require("@/models/users.model");
const userService = require("@/services/users.service");
const response = require("@/utils/response");
const throw404 = require("@/utils/throw404");

exports.getList = async (req, res) => {
    try {
        const { page, limit } = req.query;
        const users = await userService.getAll(page, limit);
        response.success(res, 200, users, "Lấy danh sách users thành công");
    } catch (error) {
        response.error(res, 400, error.message);
    }
};

exports.getOne = async (req, res) => {
    try {
        const { id } = req.user;
        const user = await userService.getById(+id);
        response.success(res, 200, req.user, "Lấy id user thành công");
    } catch (error) {
        response.error(res, 400, error.message);
    }
};

exports.create = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return response.error(res, 400, "Vui lòng nhập đầy đủ name, email, password");
        }

        const newUser = await userService.create({ name, email, password });
        response.success(res, 201, newUser, "Tạo user thành công");
    } catch (error) {
        response.error(res, 400, error.message);
    }
};

exports.update = async (req, res) => {
    try {
        const { id } = req.user;
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return response.error(res, 400, "Thiếu trường bắt buộc");
        }

        const updateUser = await userService.update(+id, {
            name,
            email,
            password,
        });

        if (!updateUser) {
            return throw404("User không tồn tại");
        }
        response.success(res, 200, updateUser, "Cập nhật người dùng thành công");
    } catch (error) {
        response.error(res, 500, error.message);
    }
};

exports.remove = async (req, res) => {
    const isSuccess = await userService.remove(req.user.id);
    if (!isSuccess) {
        throw404();
    }
    response.success(res, 204);
};
