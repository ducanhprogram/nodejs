require("module-alias/register");
const express = require("express");
const expressLayouts = require("express-ejs-layouts");

const router = require("@/routes/api");
const adminRouter = require("@/routes/admin");
const handleNotFound = require("@/middlewares/errrors/handleNotFound");
const handleErrors = require("@/middlewares/errrors/handleErrors");
const handlePagination = require("@/middlewares/handlePagination");
const handleAdminSidebar = require("@/middlewares/admin/handleAdminSidebar");
const app = express();
const port = 3000;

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
app.set("layout extractStyles", true);
app.set("layout extractScripts", true);

app.use("/api/v1", router);
app.use("/admin", handleAdminSidebar, adminRouter);

// Middleware not found
app.use(handleNotFound);

// Mội lỗi throw sẽ bị lọt vào đây
app.use(handleErrors);

app.listen(port, () => {
    console.log(`App running on port ${port}`);
});
