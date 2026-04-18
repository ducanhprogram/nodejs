const express = require("express");
const router = express.Router();
const userController = require("@/controllers/admin/users.controller");
const userValidators = require("@/validators/admin/users.validator");

router.get("/", userController.index);
router.post("/", userValidators.createUser, userController.store);
router.get("/create", userController.create);
router.get("/:id/edit", userController.edit);
router.get("/:id", userController.show);
router.put("/:id", userController.update);
module.exports = router;
