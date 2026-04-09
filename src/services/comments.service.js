const { readDb, writeDb } = require("@/utils/jsonDb");
const throw404 = require("@/utils/throw404");
const RESOURCE = "comments";

const getCommentsByPostId = async (postId) => {
    const comments = await readDb(RESOURCE);
    const comment = comments.filter((comment) => {
        return comment.post_id === +postId;
    });

    return comment;
};

const commentsService = {
    getCommentsByPostId,
};

module.exports = commentsService;
