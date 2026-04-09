const express = require("express");
const router = express.Router();

const userController = require("@/controllers/api/users.controller");
const userService = require("@/services/users.service");
const throw404 = require("@/utils/throw404");
const attachResourceLoaders = require("@/utils/attachResourceLoaders");

attachResourceLoaders(router, ["user"]);

router.get("/", userController.getList);
router.get("/:user", userController.getOne);

router.post("/", userController.create);
router.put("/:user", userController.update);

router.delete("/:user", userController.remove);

module.exports = router;
