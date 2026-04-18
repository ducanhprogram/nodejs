const usersService = require("@/services/users.service");
const throw404 = require("@/utils/throw404");

exports.index = async (req, res) => {
    const page = req.query.page ?? 1;
    const limit = req.query.limit ?? 10;
    const { users, total } = await usersService.getAll(page, limit);

    res.render("admin/users/index", {
        pageTitle: "Users",
        users,
        total,
    });
};

exports.show = async (req, res) => {
    const { id } = req.params;
    const user = await usersService.getById(id);
    if (!user) {
        throw404();
    }
    res.render("admin/users/show", {
        pageTitle: `User: ${user.name}`,
        user,
    });
};

exports.create = async (req, res) => {
    res.render("admin/users/create", {
        errors: {},
        old: {},
    });
};

exports.store = async (req, res) => {
    const { confirm_password, ...body } = req.body;
    await usersService.create(body);
    res.redirect("/admin/users");
};

exports.edit = async (req, res) => {
    const id = +req.params.id;
    const user = await usersService.getById(id);
    res.render("admin/users/edit", {
        errors: {},
        old: user,
    });
};

exports.update = async (req, res) => {
    const user = await usersService.update(req.params.id, req.body);
    res.redirect(`/admin/users/${req.params.id}/edit`);
};
