require("module-alias/register");
const express = require("express");
const expressLayouts = require("express-ejs-layouts");
const cookieParser = require("cookie-parser");

const router = require("@/routes/api");
const adminRouter = require("@/routes/admin");
const handleNotFound = require("@/middlewares/errrors/handleNotFound");
const handleErrors = require("@/middlewares/errrors/handleErrors");
const handlePagination = require("@/middlewares/handlePagination");
const handleAdminSidebar = require("@/middlewares/admin/handleAdminSidebar");
const app = express();
const port = 3000;

const methodOverride = require("method-override");
const handleSession = require("@/middlewares/admin/handleSession");
const shareLocals = require("@/middlewares/admin/shareLocals");
const checkAuth = require("@/middlewares/admin/checkAuth");
// Hỗ trợ từ query hoặc input hidden

app.use(cookieParser());
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));
app.use(express.json());

app.use(handlePagination);

// Views
app.set("view engine", "ejs");
app.set("views", "./src/views");

// Set template engine
app.use(expressLayouts);
app.set("layout", "admin/layouts/default");

app.use("/api/v1", router);
app.use("/admin", handleSession, shareLocals, checkAuth, handleAdminSidebar, adminRouter);

// Middleware not found
app.use(handleNotFound);

// Mội lỗi throw sẽ bị lọt vào đây
app.use(handleErrors);

app.listen(port, () => {
    console.log(`App running on port ${port}`);
});
