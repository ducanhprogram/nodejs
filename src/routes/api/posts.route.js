const express = require("express");
const router = express.Router();

const postsController = require("@/controllers/api/posts.controller");
const postValidators = require("@/validators/api/posts.validator");

router.get("/", postsController.getAllPosts);

// Lấy ra comments của bài posts
router.get("/:id/comments", postsController.getCommentsByPost);

// [Get] / posts/:id
router.get("/:id", postsController.getPostById);

// [POST] /posts
router.post("/", postValidators.createPost, postsController.createPost);

// [PUT] /posts
router.put("/:id", postValidators.updatePost, postsController.updatePost);

router.delete("/:id", postsController.deletePost);

module.exports = router;
