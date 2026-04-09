const commentsService = require("@/services/comments.service");
const postsService = require("@/services/posts.service");
const { readDb, writeDb } = require("@/utils/jsonDb");
const response = require("@/utils/response");
const throw404 = require("@/utils/throw404");
const RESOURCE = "posts";

exports.getAllPosts = async (req, res) => {
    const posts = await postsService.getAllPosts(RESOURCE);
    response.success(res, 200, posts);
};

exports.getPostById = async (req, res) => {
    const post = await postsService.getPostById(req.params.id);
    if (!post) throw404();

    response.success(res, 200, post);
};
exports.createPost = async (req, res) => {
    const post = await postsService.createPost(req.body);
    response.success(res, 201, post);
};

exports.updatePost = async (req, res) => {
    const data = req.body;
    const postId = +req.params.id;
    const post = await postsService.updatePost(postId, data);

    if (!post) {
        throw404();
    }

    // Object.assign(post, req.body);

    // await writeDb(RESOURCE, posts);

    response.success(res, 200, post);
};

exports.deletePost = async (req, res) => {
    const post = await postsService.deletePost(+req.params.id);

    if (!post) {
        throw404();
    }

    response.success(res, 204).end();
};

exports.getCommentsByPost = async (req, res) => {
    const postId = +req.params.id;
    const post = await postsService.getPostById(postId);

    if (!post) {
        throw404();
    }

    const comments = await commentsService.getCommentsByPostId(postId);

    const result = {
        ...post,
        comments,
    };

    response.success(res, 200, result);
};
