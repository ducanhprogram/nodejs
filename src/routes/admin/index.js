const express = require("express");
const router = express.Router();

const usersRouter = require("./users.route");
const authRouter = require("./auth.route");
const dashboardRouter = require("./dashboard.route");
const settingsRouter = require("./settings.route");
const postRouter = require("./posts.route");

const accountSettingsRouter = require("./accountSettings.route");

router.use("/users", usersRouter);
router.use("/", authRouter);
router.use("/dashboard", dashboardRouter);
router.use("/settings", settingsRouter);
router.use("/account-settings", accountSettingsRouter);
router.use("/posts", postRouter);

module.exports = router;
