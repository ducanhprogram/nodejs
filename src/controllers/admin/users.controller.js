const userService = require("@/services/users.service");
const throw404 = require("@/utils/throw404");

exports.index = async (req, res) => {
    const page = req.query.page ?? 1;
    const limit = req.query.limit ?? 10;
    const { users, total } = await userService.getAll(page, limit);
    res.render("admin/users/index", {
        pageTitle: "Users",
        users,
        total,
    });
};

exports.show = async (req, res) => {
    const { id } = req.params;
    const user = await userService.getById(id);
    if (!user) {
        throw404();
    }
    res.render("admin/users/show", {
        pageTitle: `User: ${user.name}`,
        user,
    });
};
