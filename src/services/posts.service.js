const { readDb, writeDb } = require("@/utils/jsonDb");
const throw404 = require("@/utils/throw404");
const RESOURCE = "posts";

const getAllPosts = async () => {
    const posts = await readDb(RESOURCE);
    return posts;
};

const getPostById = async (postId) => {
    const posts = await readDb(RESOURCE);
    const post = posts.find((post) => post.id === +postId);
    return post ?? null;
};

const createPost = async (data) => {
    const posts = await readDb(RESOURCE);
    const nextId = (posts.at(-1)?.id ?? 0) + 1;
    const post = {
        ...data,
        id: nextId,
    };
    posts.push(post);
    await writeDb(RESOURCE, posts);

    return post;
};

const updatePost = async (postId, data) => {
    const posts = await readDb(RESOURCE);
    const post = posts.find((post) => post.id === postId);

    Object.assign(post, data);

    await writeDb(RESOURCE, posts);
    return post;
};

const deletePost = async (postId) => {
    const posts = await readDb(RESOURCE);
    const postIndex = posts.findIndex((post) => post.id === +postId);

    if (postIndex === -1) {
        throw404();
    }

    if (postIndex === -1) {
        throw404();
    }

    posts.splice(postIndex, 1);

    await writeDb(RESOURCE, posts);

    return;
};

const postsService = {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
};

module.exports = postsService;

/*
Posts
[GET] /api/v1/posts
[POST] /api/v1/posts
[GET] /api/v1/posts/:id
[PUT/PATCH] /api/v1/posts/:id
[DELETE] /api/v1/posts/:id

Post comments
[GET] /api/v1/posts/:id/comments

Comments:
[GET] /api/v1/comments
[POST] /api/v1/comments
[GET] /api/v1/comments/:id
[PUT/PATCH] /api/v1/comments/:id
[DELETE] /api/v1/comments/:id
*/
