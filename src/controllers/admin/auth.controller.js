const userService = require("@/services/users.service");
const { hashPassword, comparePassword } = require("@/utils/bcrypt");

exports.showRegisterForm = async (req, res) => {
    res.render("admin/auth/register", { layout: "admin/layouts/auth" });
};

exports.register = async (req, res) => {
    const { email, password } = req.body;
    const user = await userService.create({
        email,
        password: await hashPassword(password),
    });
    res.redirect("/admin/login");
};

exports.showLoginForm = async (req, res) => {
    res.render("admin/auth/login", { layout: "admin/layouts/auth", error: null });
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    const user = await userService.getByEmail(email);
    if (!user) {
        return res.render("admin/auth/login", {
            layout: "admin/layouts/auth",
            error: "Email hoặc mật khẩu không đúng",
        });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
        return res.render("admin/auth/login", {
            layout: "admin/layouts/auth",
            error: "Email hoặc mật khẩu không đúng",
        });
    }

    if (user) {
        req.session.userId = user.id;
    }

    res.redirect("/admin/dashboard");
};

exports.logout = (req, res) => {
    delete req.session.userId;
    res.redirect("/admin/login");
};
