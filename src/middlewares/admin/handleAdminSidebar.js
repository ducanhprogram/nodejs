const sidebarItems = [
    {
        title: "Dashboard",
        icon: "fa-home",
        path: "/dashboard", // -> /admin
    },
    {
        title: "Users",
        icon: "fa-users",
        path: "/users",
    },
    {
        title: "Categories",
        icon: "fa-tags",
        path: "/categories",
    },
    {
        title: "Products",
        icon: "fa-shopping-cart",
        path: "/products",
    },
    {
        title: "Topics",
        icon: "fa-bookmark",
        path: "/topics",
    },
    {
        title: "Posts",
        icon: "fa-file-alt",
        path: "/posts",
    },
    {
        title: "Comments",
        icon: "fa-comments",
        path: "/comments",
    },
    {
        title: "Analytics",
        icon: "fa-chart-bar",
        path: "/analytics",
    },
];

function handleAdminSidebar(req, res, next) {
    // res.locald.path : path tự đặt tên
    // req.path :  path là thuộc tính của đối tượng req, chứa đường dẫn thực tế của request, Đây là thuộc tính có sẵn của Express. Nó trả về đường dẫn URL (không bao gồm query string).
    res.locals.path = req.path;
    res.locals.sidebarItems = sidebarItems;
    next();
}

module.exports = handleAdminSidebar;
